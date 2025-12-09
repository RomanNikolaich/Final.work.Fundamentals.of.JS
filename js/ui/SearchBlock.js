/**
 * Класс SearchBlock
 * Используется для взаимодействия со строкой ввода и поиска изображений
 */
class SearchBlock {
  constructor(element) {
    this.element = element;
    this.input = this.element.querySelector('input[type="text"]');
    this.replaceBtn = this.element.querySelector('.replace');
    this.addBtn = this.element.querySelector('.add');

    this.registerEvents();
  }

  /**
   * Выполняет подписку на кнопки "Заменить" и "Добавить"
   */
  registerEvents() {
    this.replaceBtn.addEventListener('click', () => {
      const userId = this.input.value.trim();
      console.log('Replace clicked. User ID:', userId); // ← добавьте это
      if (!userId) return;

      VK.get(userId, (urls) => {
        console.log('VK.get callback received:', urls); // ← и это
        App.imageViewer.clear();
        App.imageViewer.drawImages(urls);
      });
    });

    this.addBtn.addEventListener('click', () => {
      const userId = this.input.value.trim();
      if (!userId) return;

      VK.get(userId, (urls) => {
        App.imageViewer.clear();
        App.imageViewer.drawImages(urls);
      });
    });
  }
}