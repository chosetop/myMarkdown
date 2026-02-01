---
title: 'CSS Module和Scoped CSS的区别'
description: '分别介绍了CSS Module和Scoped CSS以及之间的区别'
date: '2025-4-27'
---

## CSS Module
- **什么是style module？**
   \<style module\> 是一种局部作用域的 CSS 技术。
*可以自动给类名加密名（哈希化），防止不同组件之间的样式冲突
 普通 CSS 是全局的，容易互相覆盖。
 module 加了之后，每个组件的 class 都是独一无二的。*
- **工作原理**
 ```html
 <template>
  <p :class="$style.red">This should be red</p>
</template>

<style module>
.red {
  color: red;
}
</style>

 ```
 1. 定义了一个red类
 2. Vue 自动把 .red 生成一个独特的名字，比如 .red_abc123
 3. 模板里用 :class="$style.red" 来动态绑定这个“加密后”的类名
 4. 页面上\<p\> 的实际渲染结果是类似：
  ```
  <p class="red_abc123">This should be red</p>
```

- **可以自己给$style命名**
```html
<template>
  <p :class="mystyle.red">This should be red</p>
</template>

<style module="mystyle">
.red {
  color: red;
}
</style>
```
## Scoped CSS
- **什么是Scoped CSS？**
Scoped CSS 就是让 CSS 样式只作用在当前组件内部，不会影响到外面的其他组件。同样也是一种局部作用域的CSS技术。
- **工作原理**
Vue 在编译阶段会自动做两件事
1. 给 HTML 元素加一个特定的属性
```html
<div class="title" data-v-123abc>Hello Scoped CSS</div>
```
2. 修改 CSS 选择器，强制带上这个属性
```html
<style>
.title[data-v-123abc] {
  color: red;
}
</style>
```
- **深度选择器::v-deep**

打破 scoped 的限制，穿透到子组件内部元素
```html
<style scoped>
.parent-class ::v-deep .child-class {
  color: blue;
}
</style>
```
如果是针对某个模块
```html
<style scoped>
::v-deep(.child-class) {
  font-size: 20px;
}
</style>
```
- **全局样式:global**

在 scoped 里面声明全局样式
```html
<style scoped>
:global(.global-class) {
  color: green;
}
</style>
```
真正的全局样式，不会被 data-v-id 限制住。
适合用来定义那些到处都要用的小工具类，比如 .text-center、.flex-center。

- **插槽元素样式 :slotted**

给插槽（slot）内容加样式
```html
<template>
  <div class="wrapper">
    <slot></slot>
  </div>
</template>

<style scoped>
:slotted(p) {
  color: purple;
  font-weight: bold;
}
</style>
```
:slotted 只能作用在插槽的第一层元素
不能选中嵌套层很深的子元素

## 总结
![图片](https://mp-af7fce00-5123-404b-a663-efef7a2e5985.cdn.bspapp.com/blog/Scoped-Module/scoped&moudles.png)