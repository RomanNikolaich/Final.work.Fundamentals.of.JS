/**
 * Класс App управляет всем приложением
 * */
class App {
  /**
   * С вызова этого метода начинается работа всего приложения
   * Он производит перваоначальную настройку блоков поиска и просмотра изображений,
   * а так же всплывающих окон.
   * */
  static init() {
    this.searchBlock = new SearchBlock(document.getElementsByClassName('search-block')[0]);
    this.imageViewer = new ImageViewer(document.getElementsByClassName('images-wrapper')[0]);
    this.initModals();
  }

  /**
   * Инициализирует всплывающее окна
   * */
  static initModals() {
    this.modals = {
      fileUploader: new FileUploaderModal($('.ui.modal.file-uploader-modal').modal({closable: false})),
      filePreviewer: new PreviewModal($('.ui.modal.uploaded-previewer-modal').modal({closable: false})),
    }

    // Открываем окно для загрузки фото
    const sendToYandex = document.querySelector('.button.send');
    if (sendToYandex) {
      sendToYandex.addEventListener('click', () => {
        const modal = App.getModal('fileUploader');
        const selectedImages = document.querySelectorAll('.images-list img.selected');
        if (selectedImages.length > 0) {
          modal.showImages(selectedImages); 
      }

      App.getModal('fileUploader').open();
  
      });
    };
    // Открываем окно для загруженных фото
    const showUploadedFiles = document.querySelector('.ui.primary.button.show-uploaded-files');
    if (showUploadedFiles) {
      showUploadedFiles.addEventListener('click', () => {
        const showUploadedBlock = App.getModal('filePreviewer');
        showUploadedBlock.showImages();
        showUploadedBlock.open();
      });
    }

  }

   /**
   * Возвращает всплывающее окно
   * Обращается к объекту App.modals и извлекает
   * из него свойство modalName:
   * App.getModal( 'login' ); // извелекает App.modals.login
   * */
  static getModal(name) {
    return this.modals[name];
  }
}
