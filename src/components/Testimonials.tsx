import { testimonials } from "@/config/site";

export default function Testimonials() {
  const authorized = testimonials.filter((testimonial) => testimonial.authorized);
  if (!authorized.length) return null;
  return <section className="section testimonials-section" aria-labelledby="testimonials-title"><p className="eyebrow">Palavras de quem viveu esse cuidado</p><h2 id="testimonials-title">A beleza de se sentir<br /><em>bem consigo mesma.</em></h2><div className="testimonials-list">{authorized.map((testimonial) => <figure key={testimonial.id}><blockquote><p>“{testimonial.quote}”</p></blockquote><figcaption>{testimonial.name}{testimonial.service && <span>{testimonial.service}</span>}</figcaption></figure>)}</div></section>;
}
