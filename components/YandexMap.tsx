import React, { useRef, useEffect, useCallback } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

// ─────────────────────────────────────────
// Типы
// ─────────────────────────────────────────
export type MapPoint = {
  lat: number;
  lon: number;
  title: string;
};

type Props = {
  apiKey: string;
  center: { lat: number; lon: number };
  fromPoint: MapPoint | null;
  toPoint: MapPoint | null;
  zoom?: number;
  onMapPress: (coords: { lat: number; lon: number }) => void;
};

// ─────────────────────────────────────────
// HTML-страница с Yandex Map
// Генерируется один раз при монтировании компонента.
// Обновление маркеров и маршрута — через injectJavaScript.
// ─────────────────────────────────────────
function buildMapHtml(
  apiKey: string,
  center: { lat: number; lon: number },
  zoom: number,
): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"/>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    html, body, #map { width:100%; height:100%; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://api-maps.yandex.ru/2.1/?apikey=${apiKey}&lang=ru_RU"></script>
  <script>
    var mapObj     = null;
    var fromMarker = null;
    var toMarker   = null;
    var multiRoute = null;

    ymaps.ready(function () {
      mapObj = new ymaps.Map('map', {
        center: [${center.lat}, ${center.lon}],
        zoom: ${zoom},
        controls: ['zoomControl']
      });

      // Клик по карте → отправляем координаты в React Native
      mapObj.events.add('click', function (e) {
        var c   = e.get('coords');
        var msg = JSON.stringify({ type: 'mapPress', lat: c[0], lon: c[1] });
        if (window.ReactNativeWebView) {
          window.ReactNativeWebView.postMessage(msg);  // Native
        } else {
          window.parent.postMessage(msg, '*');          // Web iframe
        }
      });
    });

    // Обновить маркеры и маршрут.
    // Вызывается из React Native через injectJavaScript.
    function updateMap(fromPoint, toPoint) {
      if (!mapObj) return;

      // Удаляем старые объекты
      if (fromMarker) { mapObj.geoObjects.remove(fromMarker); fromMarker = null; }
      if (toMarker)   { mapObj.geoObjects.remove(toMarker);   toMarker   = null; }
      if (multiRoute) { mapObj.geoObjects.remove(multiRoute); multiRoute = null; }

      // Маркер «Откуда» — зелёный
      if (fromPoint) {
        fromMarker = new ymaps.Placemark(
          [fromPoint.lat, fromPoint.lon],
          { balloonContent: fromPoint.title || 'Откуда' },
          { preset: 'islands#greenDotIconWithCaption', iconCaptionMaxWidth: '120' }
        );
        mapObj.geoObjects.add(fromMarker);
      }

      // Маркер «Куда» — красный
      if (toPoint) {
        toMarker = new ymaps.Placemark(
          [toPoint.lat, toPoint.lon],
          { balloonContent: toPoint.title || 'Куда' },
          { preset: 'islands#redDotIconWithCaption', iconCaptionMaxWidth: '120' }
        );
        mapObj.geoObjects.add(toMarker);
      }

      // Маршрут — если выбраны обе точки
      if (fromPoint && toPoint) {
        multiRoute = new ymaps.multiRouter.MultiRoute(
          {
            referencePoints: [
              [fromPoint.lat, fromPoint.lon],
              [toPoint.lat,   toPoint.lon]
            ],
            params: { routingMode: 'auto' }
          },
          { boundsAutoApply: true }
        );
        mapObj.geoObjects.add(multiRoute);
      }
    }

    // Слушаем сообщения от React Native (альтернативный канал)
    function onRNMessage(e) {
      try {
        var data = JSON.parse(e.data);
        if (data.type === 'updatePoints') updateMap(data.fromPoint, data.toPoint);
      } catch (ex) {}
    }
    document.addEventListener('message', onRNMessage); // Android
    window.addEventListener('message', onRNMessage);   // iOS / Web
  </script>
</body>
</html>`;
}

// ─────────────────────────────────────────
// Ленивый импорт WebView
// react-native-webview недоступен на веб-платформе,
// поэтому импортируем только на native.
// ─────────────────────────────────────────
const NativeWebView: React.ComponentType<any> | null =
  Platform.OS !== 'web'
    ? (require('react-native-webview') as typeof import('react-native-webview')).WebView
    : null;

// ─────────────────────────────────────────
// Компонент YandexMap
// ─────────────────────────────────────────
export default function YandexMap({
  apiKey,
  center,
  fromPoint,
  toPoint,
  zoom = 12,
  onMapPress,
}: Props) {
  const webviewRef  = useRef<any>(null);
  const htmlContent = buildMapHtml(apiKey, center, zoom);

  // При изменении fromPoint / toPoint — инжектим JS в WebView
  useEffect(() => {
    if (Platform.OS === 'web' || !webviewRef.current) return;
    const js = `
      try {
        updateMap(${JSON.stringify(fromPoint)}, ${JSON.stringify(toPoint)});
      } catch (e) {}
      true;
    `;
    webviewRef.current.injectJavaScript(js);
  }, [fromPoint, toPoint]);

  // Обработчик сообщений из WebView (клик по карте)
  const handleMessage = useCallback(
    (event: any) => {
      try {
        const raw  = event.nativeEvent?.data ?? event.data ?? '{}';
        const data = JSON.parse(raw);
        if (data.type === 'mapPress') {
          onMapPress({ lat: data.lat, lon: data.lon });
        }
      } catch {}
    },
    [onMapPress],
  );

  // ── Web: iframe-заглушка ─────────────────
  if (Platform.OS === 'web') {
    return React.createElement('iframe', {
      srcDoc: htmlContent,
      title: 'Yandex Map',
      style: { flex: 1, border: 'none', width: '100%', height: '100%' },
    });
  }

  // ── Native: WebView ──────────────────────
  if (!NativeWebView) return null;

  return (
    <View style={styles.container}>
      <NativeWebView
        ref={webviewRef}
        source={{ html: htmlContent }}
        style={styles.webview}
        onMessage={handleMessage}
        javaScriptEnabled
        domStorageEnabled
        originWhitelist={['*']}
        mixedContentMode="always"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview:   { flex: 1, backgroundColor: '#0f172a' },
});
