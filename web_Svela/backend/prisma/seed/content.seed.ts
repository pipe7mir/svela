import { PostStatus, PrismaClient } from '@prisma/client';

async function seedPosts(prisma: PrismaClient): Promise<void> {
  const posts = [
    {
      title: 'Cómo prepararte para tu primera sesión [PRUEBA]',
      slug: 'primera-sesion-psicologia-prueba',
      excerpt: 'Artículo de prueba publicado sobre la primera consulta.',
      content: 'Contenido de prueba para validar la lectura del blog.',
      status: PostStatus.published,
      publishedAt: new Date(),
    },
    {
      title: 'Señales de sobrecarga emocional [PRUEBA]',
      slug: 'senales-sobrecarga-emocional-prueba',
      excerpt: 'Segundo artículo de prueba publicado.',
      content: 'Contenido de prueba sobre regulación emocional.',
      status: PostStatus.published,
      publishedAt: new Date(),
    },
    {
      title: 'Borrador de artículo clínico [PRUEBA]',
      slug: 'borrador-articulo-prueba',
      excerpt: 'Este artículo está en borrador y no debe salir en /public/posts.',
      content: 'Contenido en borrador.',
      status: PostStatus.draft,
      publishedAt: null,
    },
  ];
  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        ...post,
        tags: ['prueba', 'psicologia'],
        seo: { title: post.title, description: post.excerpt, noIndex: false },
      },
    });
  }
}

async function seedFaqsAndTestimonials(prisma: PrismaClient): Promise<void> {
  if ((await prisma.faq.count()) === 0) {
    await prisma.faq.createMany({
      data: [
        { question: '¿Qué pasa en la primera sesión? [PRUEBA]', answer: 'Nos conocemos. Me cuentas lo que quieras compartir y vemos juntos si este espacio es para ti.', order: 1 },
        { question: '¿Y si no sé por dónde empezar? [PRUEBA]', answer: 'Es lo más común. No necesitas llegar con todo claro: empezamos por donde puedas.', order: 2 },
        { question: '¿Tengo que estar muy mal para ir a terapia? [PRUEBA]', answer: 'No. La terapia también sirve para entenderte mejor y cuidarte antes de que todo pese más.', order: 3 },
        { question: '¿Lo que hablemos es confidencial? [PRUEBA]', answer: 'Sí. Todo lo que conversamos está protegido por el secreto profesional.', order: 4 },
        { question: '¿Cuánto dura un proceso? [PRUEBA]', answer: 'Depende de cada persona. Lo definimos juntos y lo revisamos en el camino.', order: 5 },
        { question: '¿Atiendes online? [PRUEBA]', answer: 'Sí, por videollamada, además de la atención presencial en [CIUDAD].', order: 6 },
        { question: '¿Cómo cancelo o reprogramo? [PRUEBA]', answer: '[POLÍTICA DE CANCELACIÓN: con cuánta anticipación y por qué medio.]', order: 7 },
      ],
    });
  }
  if ((await prisma.testimonial.count()) === 0) {
    await prisma.testimonial.createMany({
      data: [
        { authorName: 'Persona Prueba A', content: 'Testimonio de prueba', rating: 5, consentGiven: true, isPublished: true },
        { authorName: 'Persona Prueba B', content: 'Testimonio de prueba', rating: 5, consentGiven: true, isPublished: true },
      ],
    });
  }
}

export async function seedContent(prisma: PrismaClient): Promise<void> {
  await seedPosts(prisma);
  await seedFaqsAndTestimonials(prisma);
}
