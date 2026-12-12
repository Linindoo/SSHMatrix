import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import Hero from './components/Hero.vue'
import FeatureGrid from './components/FeatureGrid.vue'
import ScreenshotGallery from './components/ScreenshotGallery.vue'
import StepList from './components/StepList.vue'
import LangSwitch from './components/LangSwitch.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // Sits in the same nav slot as the stock language flyout; CSS orders it
      // right after the search box so it keeps its original position.
      'nav-bar-content-before': () => h(LangSwitch)
    })
  },
  enhanceApp({ app }) {
    app.component('Hero', Hero)
    app.component('FeatureGrid', FeatureGrid)
    app.component('ScreenshotGallery', ScreenshotGallery)
    app.component('StepList', StepList)
  }
} satisfies Theme
