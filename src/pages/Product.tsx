import { business } from '../config/business'
import { Cta, Features, PageHeader, Showcase } from '../components/marketing/Sections'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function Product() {
  useDocumentMeta('Product', `${business.name} features: ${business.features.map((f) => f.title).join(', ')}.`)
  return (
    <>
      <PageHeader eyebrow="Product" title={`Every product, on *one record*.`} intro="Read supplier documents, keep one versioned record per SKU, check it is complete, and send only approved data to the channels you sell through." />
      <Features full />
      <Showcase />
      <Cta />
    </>
  )
}
