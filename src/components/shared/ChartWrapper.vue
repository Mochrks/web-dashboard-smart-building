<template>
  <apexchart
    :type="type"
    :height="height"
    :options="mergedOptions"
    :series="series"
  />
</template>

<script setup lang="ts">
  import { computed } from 'vue'

  const props = defineProps<{
    type: string
    height?: number | string
    series: any[]
    options?: Record<string, any>
  }>()

  const defaultOptions = {
    chart: {
      background: 'transparent',
      fontFamily: "'Google Sans', 'Inter', sans-serif",
      toolbar: { show: false },
      zoom: { enabled: false },
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
      },
    },
    theme: { mode: 'dark' },
    grid: {
      borderColor: '#262B36',
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
      padding: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    xaxis: {
      labels: {
        style: {
          colors: '#6B7280',
          fontSize: '11px',
          fontFamily: "'Google Sans', sans-serif",
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: {
          colors: '#6B7280',
          fontSize: '11px',
          fontFamily: "'Google Sans', sans-serif",
        },
      },
    },
    tooltip: {
      theme: 'dark',
      style: { fontSize: '12px' },
      y: { formatter: (val: number) => val?.toLocaleString() },
    },
    legend: {
      labels: { colors: '#9CA3AF' },
      fontSize: '12px',
      fontFamily: "'Google Sans', sans-serif",
      markers: { size: 4, offsetX: -2, shape: 'circle' },
      itemMargin: { horizontal: 12 },
    },
    stroke: { curve: 'smooth', width: 2 },
    fill: { opacity: 1 },
    dataLabels: { enabled: false },
    colors: ['#C6A969', '#3B82F6', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6'],
  }

  const mergedOptions = computed(() => {
    return deepMerge(defaultOptions, props.options || {})
  })

  function deepMerge(target: any, source: any): any {
    const result = { ...target }
    for (const key in source) {
      if (
        source[key] &&
        typeof source[key] === 'object' &&
        !Array.isArray(source[key])
      ) {
        result[key] = deepMerge(target[key] || {}, source[key])
      } else {
        result[key] = source[key]
      }
    }
    return result
  }
</script>
