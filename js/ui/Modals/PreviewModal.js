/**
 * Класс PreviewModal
 * Используется как обозреватель загруженных файлов в облаке
 */

class PreviewModal extends BaseModal {
  constructor(element) {
    super(element);
    this.closeIcon = this.element.querySelector('.x.icon');
    this.content = this.element.querySelector('.scrolling.content');
    this.asterisk = this.element.querySelector('.asterisk.loading.icon.massive');

    this.registerEvents();
  }

    /**
   * Добавляет следующие обработчики событий:
   * 1. Клик по крестику на всплывающем окне, закрывает его
   * 2. Клик по контроллерам изображения: 
   * Отправляет запрос на удаление изображения, если клик был на кнопке delete
   * Скачивает изображение, если клик был на кнопке download
   */

  registerEvents() {
    this.closeIcon.addEventListener('click', () => {
      this.close();
    });

    this.content.addEventListener('click', (e) => {

      if (e.target.closest('.delete')) {
        const deleteBtn = e.target.closest('.delete');
        const path = deleteBtn.dataset.path;

        const icon = deleteBtn.querySelector('i');
        icon.className = 'icon spinner loading';
        deleteBtn.classList.add('disabled');

        Yandex.removeFile(path, (err) => {
          if (!err) {
            
            const container = deleteBtn.closest('.image-preview-container');
            if (container) container.remove();

            const remaining = this.content.querySelectorAll('.image-preview-container');
            if (remaining.length === 0) {
              this.close(); 
            }
          } else {
            icon.className = 'trash icon';
            deleteBtn.classList.remove('disabled');
          }
        });
      }

      if (e.target.closest('.download')) {
        const downloadBtn = e.target.closest('.download');
        const fileUrl = downloadBtn.dataset.file;
        Yandex.downloadFileByUrl(fileUrl);
      }
    });
  }

  /**
 * Загружает список файлов и отображает их
 */
  showImages() {

    this.content.innerHTML = '<div class="ui active centered inline loader"></div>';
    
    Yandex.getUploadedFiles((err, data) => {
      if (err) {
        console.error('Ошибка загрузки файлов:', err);
        this.content.innerHTML = '<p>Ошибка загрузки файлов</p>';
        return;
      }

      if (!data || !data.items || data.items.length === 0) {
        this.content.innerHTML = '<p>Нет загруженных файлов</p>';
        return;
      }

      const images = data.items.filter(item => {

        return item.path && (
          item.path.startsWith('disk:/VK_Photos/') ||
          item.path.startsWith('/VK_Photos/') ||
          item.path.includes('VK_Photos')
        );
      });

      if (images.length === 0) {
        this.content.innerHTML = '<p>В папке VK_Photos нет изображений</p>';
        return;
      }

      const imagesHTML = images.map(img => this.getImageInfo(img)).join('');
      this.content.innerHTML = imagesHTML;
    });
  }

  /**
   * Форматирует дату вида "2021-12-30T20:40:02+00:00"
   * в формат: «30 декабря 2021 г. в 23:40» (с учётом локального времени)
   */
  formatDate(isoDateString) {
    const date = new Date(isoDateString);

    const day = date.getDate();
    const monthNames = [
      'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
      'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${day} ${month} ${year} г. в ${hours}:${minutes}`;
  }

/**
 * Возвращает HTML-разметку для одного элемента
 */
  getImageInfo(item) {

    const path = item.path || '';
    const name = item.name || path.split('/').pop() || 'Без имени';
    const created = item.created ? this.formatDate(item.created) : 'Неизвестно';
    const sizeKb = item.size ? Math.round(item.size / 1024) : 0;
    
    let publicUrl = item.file || item.preview || '';
    
    if (!publicUrl && item.path) {

      const cleanPath = path.replace(/^disk:/, '');
      publicUrl = `${Yandex.HOST}/resources/download?path=${encodeURIComponent(cleanPath)}`;
    }

    return `
      <div class="image-preview-container">
        ${publicUrl ? `<img src='${publicUrl}' alt='${name}' />` : '<div class="ui placeholder"><div class="image"></div></div>'}
        <table class="ui celled table">
          <thead>
            <tr><th>Имя</th><th>Создано</th><th>Размер</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>${name}</td>
              <td>${created}</td>
              <td>${sizeKb} Кб</td>
            </tr>
          </tbody>
        </table>
        <div class="buttons-wrapper">
          <button class="ui labeled icon red basic button delete" data-path='${path}'>
            Удалить
            <i class="trash icon"></i>
          </button>
          ${publicUrl ? `
          <button class="ui labeled icon violet basic button download" data-file='${publicUrl}'>
            Скачать
            <i class="download icon"></i>
          </button>` : ''}
        </div>
      </div>
    `;
  }
}
