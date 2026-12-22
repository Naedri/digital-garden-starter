# Markdown Extension Examples

This page demonstrates VitePress markdown extensions and plugins.

## Mermaid rendering

Using [`vitepress-mermaid-renderer`](https://github.com/sametcn99/vitepress-mermaid-renderer), it supports mermaid rendering :

```mermaid
flowchart TD
  Start --> Stop
```

## Geo traces

Demo of the `vitepress-plugin-geotrace` plugin, displaying a GeoJSON trace
from `public/traces/example.geojson`.

:::geo
src: /traces/example.geojson
fullscreenLabel: "Full Screen"
downloadLabel: "Download"
:::

## Image galleries with Swiper

[`@cssnr/vitepress-swiper`](https://github.com/cssnr/vitepress-swiper) adds a `<VPSwiper>` component for image galleries and slideshows.

```vue
<VPSwiper
  :slides="[
    'https://swiperjs.com/demos/images/nature-1.jpg',
    'https://swiperjs.com/demos/images/nature-2.jpg',
    'https://swiperjs.com/demos/images/nature-3.jpg'
  ]"
  :pagination="{ type: 'fraction' }"
  :mousewheel="false"
/>
```

<VPSwiper
  :slides="[
    'https://swiperjs.com/demos/images/nature-1.jpg',
    'https://swiperjs.com/demos/images/nature-2.jpg',
    'https://swiperjs.com/demos/images/nature-3.jpg',
  ]"
  :pagination="{ type: 'fraction' }"
  :mousewheel="false"
/>

## Syntax Highlighting

VitePress provides Syntax Highlighting powered by [Shiki](https://github.com/shikijs/shiki), with additional features like line-highlighting:

**Input**

````md
```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```
````

**Output**

```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```

## Custom Containers

**Input**

```md
::: info
This is an info box.
:::

::: tip
This is a tip.
:::

::: warning
This is a warning.
:::

::: danger
This is a dangerous warning.
:::

::: details
This is a details block.
:::
```

**Output**

::: info
This is an info box.
:::

::: tip
This is a tip.
:::

::: warning
This is a warning.
:::

::: danger
This is a dangerous warning.
:::

::: details
This is a details block.
:::

## More

Check out the documentation for the [full list of markdown extensions](https://vitepress.dev/guide/markdown).
