<script setup>
defineProps({
  /** [{ label, value }] — entries with an empty value are skipped. */
  facts: { type: Array, required: true },
})
</script>

<template>
  <dl class="card flex flex-col gap-3 p-5">
    <template v-for="fact in facts" :key="fact.label">
      <div v-if="fact.value" class="flex justify-between gap-4 text-sm">
        <dt class="text-muted">{{ fact.label }}</dt>
        <dd class="text-right font-medium text-heading">{{ fact.value }}</dd>
      </div>
    </template>
  </dl>
</template>
