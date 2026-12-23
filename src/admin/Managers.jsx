import Crud from './Crud'
const common = [{ key: 'sort_order', label: 'Display order', type: 'number', hint: 'lowest first' }]
export const ProjectsManager = () => (
  <Crud table="projects" noun="project" blank={{ title: '', category: '', description: '', gradient: 'emerald', image_url: '', live_url: '', sort_order: 0, published: true }}
    summary={r => [r.title, `${r.category} - ${r.description}`, r.published]}
    fields={[{ key: 'title', label: 'Title', required: true }, { key: 'category', label: 'Category', required: true },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'gradient', label: 'Card colour', type: 'select', options: ['emerald', 'gold', 'silver', 'mint'] },
      { key: 'image_url', label: 'Image link', type: 'url', hint: 'optional, https only' }, { key: 'live_url', label: 'Live site link', type: 'url', hint: 'optional, https only' },
      ...common, { key: 'published', label: 'Show on website', type: 'bool' }]} />
)
export const ServicesManager = () => (
  <Crud table="services" noun="service" blank={{ title: '', description: '', sort_order: 0, active: true }}
    summary={r => [r.title, r.description, r.active]}
    fields={[{ key: 'title', label: 'Service name', required: true }, { key: 'description', label: 'Description', type: 'textarea', required: true }, ...common, { key: 'active', label: 'Show on website', type: 'bool' }]} />
)
export const PricingManager = () => (
  <Crud table="pricing_plans" noun="plan" blank={{ name: '', price: '', subtitle: '', features: '', highlighted: false, sort_order: 0, active: true }}
    summary={r => [`${r.name} - ${r.price}`, r.features.join(', '), r.active]}
    fields={[{ key: 'name', label: 'Plan name', required: true }, { key: 'price', label: 'Price', required: true, hint: 'e.g. $299' }, { key: 'subtitle', label: 'Short label' },
      { key: 'features', label: 'Features', type: 'list', hint: 'one per line, up to 12' }, ...common,
      { key: 'highlighted', label: 'Highlight as most popular', type: 'bool' }, { key: 'active', label: 'Show on website', type: 'bool' }]} />
)
