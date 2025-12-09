/**
 * Класс VK
 * Управляет изображениями из VK. С помощью VK API.
 * С помощью этого класса будет выполняться загрузка изображений из vk.
 * Имеет свойства ACCESS_TOKEN и lastCallback
 * */

class VK {

  static ACCESS_TOKEN = '';
  static lastCallback;

  static get(id = '', callback){
    VK.lastCallback = callback;
    const script = document.createElement('script');
    script.id = 'vk-api-script';
    script.src = `https://api.vk.com/method/photos.get?` +
      `owner_id=${encodeURIComponent(id)}&` +
      `album_id=profile&` +
      `access_token=${VK.ACCESS_TOKEN}&` +
      `v=5.199&` +
      `callback=VK.processData`;
    document.head.appendChild(script);

  }

  /**
   * Передаётся в запрос VK API для обработки ответа.
   * Является обработчиком ответа от сервера.
   */
  static processData(result){
    const script = document.getElementById('vk-api-script');
    if (script) script.remove();

    if (result.error) {
      alert(`Ошибка VK API: ${result.error.error_msg}`);
      VK.lastCallback = () => {};
      return;
    }

    const items = result.response?.items || [];
    const photoUrls = items.map(photo => photo.orig_photo.url.trim());

    if (typeof VK.lastCallback === 'function') {
      VK.lastCallback(photoUrls);
    }

    lastCallback = () => {};

  }
}
