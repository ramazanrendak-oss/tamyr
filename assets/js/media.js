/* Автовоспроизведение фоновых видео без звука (iOS/Safari) */
document.querySelectorAll('video[autoplay]').forEach(function (v) {
  v.muted = true;
  var r = v.play(); if (r && r.catch) r.catch(function () {});
});
