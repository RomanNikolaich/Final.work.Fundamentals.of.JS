/**
 * Класс BaseModal
 * Используется как базовый класс всплывающего окна
 */
class BaseModal {
  constructor( element ) {
    this.element = element[0];
    this.semanticElement = element;
  }

  /**
   * Открывает всплывающее окно
   */
  open() {
    this.semanticElement.modal('show')
  }

  /**
   * Закрывает всплывающее окно
   */
  close() {
    this.semanticElement.modal('hide')
  }
}
