document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const admissionForm = document.querySelector('[data-admission-form]');
  const statusBox = document.querySelector('[data-form-status]');

  if (admissionForm && statusBox) {
    admissionForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const studentName = admissionForm.studentName.value.trim();
      const course = admissionForm.course.value;
      const timing = admissionForm.timing.value;

      statusBox.textContent =
        `جزاک اللہ خیر! ${studentName} کی "${course}" (${timing}) کے لیے سیمپل درخواست موصول ہو گئی ہے۔ (نوٹ: یہ ایک ڈیمو ویب سائٹ ہے، کوئی حقیقی ڈیٹا محفوظ نہیں کیا گیا۔)`;
      statusBox.classList.add('visible');
      admissionForm.reset();
    });
  }
});
