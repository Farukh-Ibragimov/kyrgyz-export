# Как использовать адаптивную систему

## 1. Подключение миксинов

```scss
@use './mixins.scss' as *;
```

## 2. Использование брейкпоинтов

### Базовый синтаксис:

```scss
.my-component {
  // Стили по умолчанию (desktop)
  padding: 40px;
  font-size: 18px;

  // Tablet (≤1024px)
  @include breakpoint(tablet) {
    padding: 30px;
    font-size: 16px;
  }

  // Mobile (≤768px)
  @include breakpoint(mobile) {
    padding: 20px;
    font-size: 14px;
  }
}
```

## 3. Доступные брейкпоинты

- **mobile**: 768px (планшеты и телефоны)
- **tablet**: 1024px (маленькие мониторы и большие планшеты)
- **desktop**: 1200px (большие мониторы)

## 4. Примеры использования

### Grid система:

```scss
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @include breakpoint(tablet) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  @include breakpoint(mobile) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
```

### Типография:

```scss
.title {
  font-size: 32px;
  line-height: 140%;

  @include breakpoint(tablet) {
    font-size: 28px;
  }

  @include breakpoint(mobile) {
    font-size: 24px;
  }
}
```

### Отступы:

```scss
.section {
  padding: 80px 0;

  @include breakpoint(tablet) {
    padding: 60px 0;
  }

  @include breakpoint(mobile) {
    padding: 40px 0;
  }
}
```

## 5. Кастомные брейкпоинты

Можно использовать числовые значения:

```scss
.custom-breakpoint {
  @include breakpoint(600px) {
    // Стили для экранов ≤600px
  }
}
```

## 6. Порядок применения

Всегда пишите стили от большего к меньшему:

1. Desktop (по умолчанию)
2. Tablet
3. Mobile

Это гарантирует правильное переопределение стилей.

## 7. Тестирование

Для тестирования можно использовать класс `.responsive-test`:

```scss
.component {
  @extend .responsive-test;
}
```

Этот класс покажет текущий брейкпоинт в углу экрана.
