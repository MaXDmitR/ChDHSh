export default {
  name: 'artwork',
  title: '🖼 Галерея (Роботи учнів)',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Назва роботи',
      type: 'string',
      description: 'Наприклад: "Весняний настрій" або "Натюрморт з яблуками"',
    },
    {
      name: 'author',
      title: 'Автор та вік',
      type: 'string',
      description: 'Наприклад: "Марія, 10 років"',
    },
    {
      name: 'year',
      title: 'Назва альбому / Навчальний рік', // Змінено назву
      type: 'string',
      description: 'Вкажіть рік (2025-2026) АБО власну назву виставки (наприклад: "Весняна виставка 2026")',
      validation: (Rule) => Rule.required().error('Вкажіть назву виставки або рік!'), // Знято regex
    },
    {
      name: 'image',
      title: 'Фотографія роботи',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required().error('Завантажте фото роботи!'),
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'year',
      media: 'image',
    },
  },
}