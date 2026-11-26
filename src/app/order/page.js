import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | Order Your IPTV Subscription Online';
const description =
  'ProtoIPTV order in a few steps: choose your plan, devices and main device, then confirm on WhatsApp. 50,000+ channels in 4K, with a free trial available.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your ProtoIPTV subscription"
        lead="Choose your plan and device, then send the details to ProtoIPTV on WhatsApp. Support confirms the price, payment and activation with you directly. Compare [all plans](/pricing/) or read the [refund policy](/legal/refund/) first."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
