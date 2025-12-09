/**
 * Класс ImageViewer
 * Используется для взаимодействием блоком изображений
 * */
class ImageViewer {
  constructor(element) {
    this.element = element;

    this.container = this.element.querySelector('.images-list .ui.grid .row:first-child');
    if (!this.container) {
      console.error('ImageViewer: контейнер для изображений не найден!');
    }

    this.previewElement = this.element.getElementsByClassName('column six wide')[0].firstElementChild;
    this.previewBack = this.previewElement.src;
    this.selectAll = this.element.querySelector('.primary.button.select-all');
    this.sendToYandex = this.element.querySelector('.button.send');

    this.registerEvents();
    
  }

  /**
   * Добавляет следующие обработчики событий:
   * 1. Клик по изображению меняет класс активности у изображения
   * 2. Двойной клик по изображению отображает изображаения в блоке предпросмотра
   * 3. Клик по кнопке выделения всех изображений проверяет у всех ли изображений есть класс активности?
   * Добавляет или удаляет класс активности у всех изображений
   * 4. Клик по кнопке "Посмотреть загруженные файлы" открывает всплывающее окно просмотра загруженных файлов
   * 5. Клик по кнопке "Отправить на диск" открывает всплывающее окно для загрузки файлов
   */
  registerEvents(){
     this.container.addEventListener('dblclick', (e) => {
      if (e.target.src && e.target.src != '') {
        this.previewElement.src = e.target.src;
        e.target.classList.toggle('selected');
        
      } else {
        this.previewElement.src = this.previewBack;
      }

      this.checkButtonText();

    })

    this.container.addEventListener("click", (e) => {
      if (e.target.src && e.target.src != '') {
        e.target.classList.toggle('selected');
      this.checkButtonText();
    }
    })

    this.selectAll.addEventListener('click', () => {
      let allImages = [...this.container.querySelectorAll('img')];
      if (allImages.length === 0) return;

      const allSelected = allImages.every(img => img.classList.contains('selected'));
      const someSelected = allImages.some(img => img.classList.contains('selected'));

      if (allSelected || someSelected) {
       
        allImages.forEach(img => img.classList.remove('selected'));
      } else {
       
        allImages.forEach(img => img.classList.add('selected'));
      }

      this.checkButtonText();

  });

  }

  /**
   * Очищает отрисованные изображения
   */
  clear() {
    this.container.replaceChildren();
  }

  /**
   * Отрисовывает изображения.
  */
  drawImages(images) {

    if (!Array.isArray(images) || images.length === 0 || !this.container) {
      this.selectAll.classList.add('disabled');
      return;
    }

    const fragments = images.map(url => `
      <div class="four wide column ui medium image-wrapper">
        <img src="${url}" class="">
      </div>
    `).join('');

    this.container.insertAdjacentHTML('beforeend', fragments);
    if (this.selectAll) {
      this.selectAll.classList.remove('disabled');
    };

  }

  /**
   * Контроллирует кнопки выделения всех изображений и отправки изображений на диск
   */
  checkButtonText(){

  const allImages = [...this.container.querySelectorAll('img')];
  const selectedImages = allImages.filter(img => img.classList.contains('selected'));

  if (selectedImages.length > 0) {
    this.selectAll.textContent = "Снять выделение";
  } else {
    this.selectAll.textContent = "Выбрать всё";
  }

  if (selectedImages.length > 0) {
    this.sendToYandex.classList.remove('disabled');
  } else {
    this.sendToYandex.classList.add('disabled');
  }

  }
}