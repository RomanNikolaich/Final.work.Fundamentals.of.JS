/**
 * Класс FileUploaderModal
 * Используется как всплывающее окно для загрузки изображений
 */

class FileUploaderModal extends BaseModal {
  constructor( element ) {
    super(element);
    
    this.closeIcon = this.element.querySelector('.x.icon');
    this.closeBtn = this.element.querySelector('.actions .close.button');
    this.photosToSendBlock = this.element.querySelector('.scrolling.content');

    this.sendAllPhotosBtn = this.element.querySelector('.actions .send-all.button');

    this.registerEvents();
  }

  /**
   * Добавляет следующие обработчики событий:
   * 1. Клик по крестику на всплывающем окне, закрывает его
   * 2. Клик по кнопке "Закрыть" на всплывающем окне, закрывает его
   * 3. Клик по кнопке "Отправить все файлы" на всплывающем окне, вызывает метод sendAllImages
   * 4. Клик по кнопке загрузке по контроллерам изображения: 
   * убирает ошибку, если клик был по полю вода
   * отправляет одно изображение, если клик был по кнопке отправки
   */
  registerEvents(){
    this.closeIcon.addEventListener('click', () => this.close());

    this.closeBtn.addEventListener('click', () => this.close());

    this.sendAllPhotosBtn.addEventListener('click', () => this.sendAllImages());

    this.photosToSendBlock?.addEventListener("click", (e) => {
      if (e.target.tagName == 'input') {
        e.target.parentElement.classList.remove('error');
        return;
      }
      
      const imageContainer = e.target.closest('.image-preview-container');
      const button = e.target.closest('button')
      if (button && imageContainer) {
        this.sendImage(imageContainer);
      };
    })

  }

  /**
   * Отображает все полученные изображения в теле всплывающего окна
   */
  showImages(images) {
    this.photosToSendBlock.replaceChildren();
    const imagesHTML = [...images].reverse().map(img => this.getImageHTML(img)).join('');
    this.photosToSendBlock.insertAdjacentHTML('afterbegin', imagesHTML);
  };

  /**
   * Формирует HTML разметку с изображением, полем ввода для имени файла и кнопкной загрузки
   */
  getImageHTML(item) {
    return `
      <div class="image-preview-container">
        <img src='${item.src}' />
        <div class="ui action input">
          <input type="text" placeholder="Путь к файлу">
          <button class="ui button"><i class="upload icon"></i></button>
        </div>
      </div>
    `;

  }

  /**
   * Отправляет все изображения в облако
   */
  sendAllImages() {
    const allPhotosToSend =  [...this.photosToSendBlock.querySelectorAll('.image-preview-container')];
    for (let imageContainer of allPhotosToSend) {
      this.sendImage(imageContainer);
    }

  }

  /**
   * Валидирует изображение и отправляет его на сервер
   */
  sendImage(imageContainer) {
    const input = imageContainer.querySelector("input");
    const url = imageContainer.querySelector("img").src;

    if (!input.value) {
      input.parentElement.classList.add('error');
      return;
    }

    input.parentElement.classList.add('disabled');

    // Извлекаем расширение
    const cleanUrl = url.split('?')[0];
    const extMatch = cleanUrl.match(/\.([a-z0-9]+)$/i);
    const ext = extMatch ? `.${extMatch[1].toLowerCase()}` : '';
    let path = input.value;
    if (ext && !path.toLowerCase().endsWith(ext)) {
      path = `VK_Photos/${path}${ext}`; // кладём в папку VK_Photos
    } else {
      path = `VK_Photos/${path}`;
    }

    // Пытаемся создать папку, но если уже есть — API вернёт 409, но это OK
    Yandex.putFolder((err) => {
      // Ошибка создания папки позволяет дальше загрузить файл
      Yandex.uploadFile(path, url, (uploadErr) => {
        input.parentElement.classList.remove('disabled');
        if (!uploadErr) {
          imageContainer.remove();
          if (this.photosToSendBlock.querySelectorAll('.image-preview-container').length === 0) {
            this.close();
          }
        } else {
          console.error('Ошибка загрузки:', uploadErr);
        }
      });
    });
  }
};
