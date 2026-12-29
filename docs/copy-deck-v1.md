# Niway — Copy Deck v1

Copy listo para producción para la landing de Niway. No incluye diseño: es texto, jerarquía y microcopy para que lo pegues en `apps/web/src/routes/index.tsx` y en los componentes que ya tienes.

> Nota de origen: este documento vive en `docs/` como fuente de verdad del contenido de la landing (el copy en sí, en español e inglés). El copy real en producción vive tokenizado en `packages/i18n/messages/{en,es}.json` — este archivo es la referencia editorial, no el catálogo runtime.

---

## 0. Reglas antes de pegar nada

Tres cosas que hay que arreglar del sitio actual, porque ningún copy las salva:

1. **Los clientes del mockup son inventados.** "Northwind Retail", "Andes Health", "Fintra", "Loop Logistics" no existen. Un dev senior que entra a tu web y busca esas empresas en Google no encuentra nada, y ahí pierdes la venta. Reemplaza ese panel por algo real: tus propios productos (Laqi, Tapuy, Rakoi, Rikuchiy), o un panel genérico sin nombres de empresa.
2. **Cero métricas inventadas.** Nada de "+50 proyectos entregados" o "98% de satisfacción". Tu diferenciador no es volumen, es criterio técnico. Véndelo así.
3. **El stack del sitio actual no es tu stack.** Dice "Next.js, GraphQL, Kubernetes, AWS, Docker". Tú construyes en TanStack Start, Cloudflare Workers, Drizzle, Neon, oRPC, Bun. Eso es más raro, más específico y más creíble que la lista genérica. Ponlo.

Regla general de voz: **rebelde y dulce**. Rebelde = decimos lo que otros no dicen (precios, límites, "esto no lo hagas"). Dulce = nunca agresivo, nunca "disruptivo", nunca vendedor de humo. Cálido, directo, con humor seco.

**Léxico sí:** fuego, robar, encender, chispa, forja, taller, envío, enviar a producción, criterio, oficio.
**Léxico no:** disruptivo, sinergia, soluciones de vanguardia, transformación digital, partner estratégico, unlock, empoderar, ecosistema (salvo que hables literal de uno), "de clase mundial".

---

## 1. Núcleo de marca

**Nombre:** Niway — de _nina_ (fuego) + _suway_ (robar). Prometeo andino: el que le roba el fuego a los dioses y se lo entrega a la gente.

**Qué significa en la práctica:** la tecnología buena está encerrada en equipos grandes con presupuestos grandes. Niway la trae abajo, la vuelve accesible y la deja en manos de quien la necesita.

**Promesa en una línea:**

> Robamos el fuego. Tú lo usas para construir.

**Posicionamiento (uso interno, no va en la web):**
Niway es un estudio de producto pequeño y senior, con base en Lima y trabajo remoto. No competimos por precio ni por headcount. Competimos por criterio: elegimos bien las herramientas, escribimos código que sobrevive al proyecto y hablamos claro sobre lo que cuesta y lo que no vale la pena hacer.

---

## 2. Taglines

**Principal (la que ya tienes, funciona):**

> Nosotros robamos el fuego. Tú lanzas el producto.

**Alternativas si quieres variar por página o campaña:**

- El fuego no se pide. Se roba.
- Software con oficio, no con humo.
- Menos vendedores. Más gente que escribe el código.
- Construimos como si el código fuera nuestro. Porque después es tuyo.

**Descriptor corto (nav, footer, OG):**

> Estudio de producto digital. Web, móvil y el backend que los sostiene.

---

## 3. Header / navegación

| Elemento   | ES                    | EN                         |
| ---------- | --------------------- | -------------------------- |
| Nav 1      | Servicios             | Services                   |
| Nav 2      | Stack                 | Stack                      |
| Nav 3      | Proceso               | Process                    |
| Nav 4      | Equipo                | Team                       |
| Nav 5      | Contacto              | Contact                    |
| CTA header | Cuéntanos tu proyecto | Tell us about your project |

> Nota: el CTA actual "Start a project" suena a formulario largo y a compromiso. "Cuéntanos tu proyecto" baja la fricción y suena a conversación, que es lo que realmente pasa.

---

## 4. Hero

**Badge:** `Estudio de producto · Lima, remoto`

**H1 (opción A — la del mito, recomendada):**

> # Robamos el fuego.
>
> # Tú lanzas el producto.

**H1 (opción B — más directa, si quieres probar A/B):**

> # El equipo senior que tu producto necesitaba desde el sprint uno.

**H1 (opción C — para el mercado peruano B2B):**

> # Software que sigue funcionando cuando el proyecto termina.

**Subcopy (va con la A):**

> Diseñamos y construimos productos digitales: web, móvil y el backend que los sostiene. Equipo chico, senior, sin capas intermedias. Hablas directo con quien escribe el código, desde el primer día hasta producción.

**Bullets de confianza (3, con check):**

- Hablas directo con quien programa. No hay account manager en el medio.
- Alcance cerrado por sprint y demo cada semana. Ves el avance, no un reporte del avance.
- El repo, el dominio y la infraestructura quedan a tu nombre. Siempre.

**CTAs:**

- Primario: `Cuéntanos tu proyecto →`
- Secundario: `Cómo trabajamos`

**Texto bajo los CTAs (opcional, buena conversión):**

> Respondemos en menos de 24 h con una opinión honesta de si somos o no el equipo correcto para lo que necesitas.

---

## 5. Franja de contexto (debajo del hero)

Reemplaza el panel de clientes falsos. Tres datos verdaderos, sin números inflados:

> **Experiencia de equipo:** producto en hospitality (MGM Resorts), logística y consumo (2ULaundry), y herramientas de escritorio con video e IA (TruVideo).
> **Base:** Lima, Perú. Trabajo remoto con equipos en LATAM y EE. UU.
> **Laboratorio propio:** mantenemos nuestros productos en producción. El mismo stack que te proponemos, lo corremos nosotros.

> ⚠️ Ajusta el fraseo a lo que estés cómodo defendiendo. "Experiencia de equipo" es honesto: son roles que ocuparon las personas de Niway, no clientes de Niway. Nunca pongas los logos de esas empresas: eso sí sería mentir.

---

## 6. Servicios

**Eyebrow:** `Qué hacemos`

**H2:**

> # De la primera idea al deploy en producción

**Subtítulo:**

> Cubrimos la cadena completa. No tienes que contratar cinco proveedores para que después ninguno se haga cargo de la integración.

---

### Card 1 — Aplicaciones web

**Descripción:**
Aplicaciones que cargan rápido, funcionan en el borde y no se caen cuando les llega tráfico de verdad. Renderizado en servidor, tipado de punta a punta y despliegue global desde el primer commit.

**Detalle (bullets o tooltip):**

- TanStack Start con SSR y streaming
- Tipado end-to-end: si el backend cambia, el front no compila
- Deploy en Cloudflare Workers, cerca del usuario esté donde esté
- Diseño con Tailwind 4 y shadcn/ui, accesible y sin librerías pesadas

**Tags:** `TypeScript` `TanStack Start` `React` `Tailwind 4` `Cloudflare`

---

### Card 2 — Aplicaciones móviles

**Descripción:**
Apps que se sienten nativas porque lo son donde importa. Elegimos el enfoque según el producto: multiplataforma cuando conviene la velocidad, nativo cuando el producto lo exige.

**Detalle:**

- React Native para iterar rápido con una sola base de código
- Kotlin Multiplatform cuando quieres compartir lógica sin sacrificar la capa nativa
- Swift nativo para iOS cuando el producto vive del rendimiento o de APIs del sistema
- Publicación en tiendas, releases, crash reporting y actualizaciones OTA incluidos

**Tags:** `React Native` `Kotlin Multiplatform` `Swift` `Expo`

---

### Card 3 — Backend y APIs

**Descripción:**
El backend que aguanta. Contratos definidos antes que endpoints, esquema versionado, y una arquitectura que puedes leer seis meses después sin arrepentirte.

**Detalle:**

- Contract-first con oRPC: un solo contrato, tipado compartido entre cliente y servidor
- Drizzle ORM sobre PostgreSQL (Neon), con migraciones versionadas
- Autenticación con Better Auth: sesiones, OAuth, organizaciones y roles sin depender de un proveedor caro
- Arquitectura hexagonal y DDD cuando el dominio lo justifica. No cuando solo suena bien

**Tags:** `oRPC` `Drizzle` `PostgreSQL` `Neon` `Better Auth` `NestJS`

---

### Card 4 — Infraestructura y edge

**Descripción:**
Infraestructura que cuesta poco y no necesita un equipo dedicado para no romperse. Edge-first por defecto: menos servidores que cuidar, menos latencia, menos factura.

**Detalle:**

- Cloudflare Workers, D1, R2, KV y Queues
- CI/CD desde el primer commit, con entornos de preview por rama
- Observabilidad y alertas configuradas antes del lanzamiento, no después del incidente
- AWS cuando el proyecto ya vive ahí o el cliente lo requiere

**Tags:** `Cloudflare Workers` `R2` `Turborepo` `Bun` `AWS`

---

### Card 5 — Escritorio y herramientas internas

**Descripción:**
No todo se resuelve en el navegador. Construimos aplicaciones de escritorio y herramientas internas para equipos que necesitan acceso al sistema operativo, a archivos pesados o a hardware.

**Detalle:**

- Electron con React para apps multiplataforma
- Procesamiento de video y audio con FFmpeg
- Transcripción e IA local con Whisper y modelos on-device
- Actualizaciones automáticas, firma de código y distribución

**Tags:** `Electron` `FFmpeg` `Whisper` `Node.js`

---

### Card 6 — Refuerzo de equipo y consultoría

**Descripción:**
A veces no necesitas un proveedor, necesitas a alguien senior que entre a tu equipo y suba el nivel. Entramos a tu repo, tus rituales y tu roadmap, sin caja negra.

**Detalle:**

- Ingenieros senior integrados a tu equipo, no un recurso externo desconectado
- Auditoría de arquitectura y revisión de stack antes de que el problema sea caro
- Migraciones: de monolito a modular, de REST a contratos tipados, de VPS a edge
- Mentoría técnica y estándares de código para tu equipo interno

**Tags:** `Arquitectura` `Auditoría` `Migraciones` `Mentoría`

---

## 7. Sección de stack (sección nueva — esta es tu ventaja)

**Eyebrow:** `Con qué construimos`

**H2:**

> # Un stack elegido, no heredado

**Subtítulo:**

> No usamos algo porque está de moda ni porque siempre lo usamos. Cada pieza está acá porque se ganó el lugar. Y si tu proyecto pide otra cosa, lo decimos.

| Capa         | Herramientas                                 | Por qué                                                                                                      |
| ------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Lenguaje     | TypeScript (estricto)                        | Un solo lenguaje del front al backend. Menos contexto que cambiar, menos errores en el borde entre sistemas. |
| Web          | TanStack Start, React, Tailwind 4, shadcn/ui | SSR y routing con tipos reales. La UI es tuya, no una librería que no puedes tocar.                          |
| Móvil        | React Native, Kotlin Multiplatform, Swift    | Elegimos por producto, no por preferencia.                                                                   |
| API          | oRPC, contract-first                         | El contrato es la fuente de verdad. Si rompes la API, te enteras al compilar, no en producción.              |
| Datos        | Drizzle ORM, PostgreSQL en Neon              | SQL de verdad, tipado, con migraciones y branching de base de datos por rama.                                |
| Auth         | Better Auth                                  | Sesiones, OAuth, organizaciones y permisos, corriendo en tu infraestructura. Sin costo por usuario activo.   |
| Infra        | Cloudflare Workers, R2, D1, Queues           | Global desde el día uno. Cuesta menos y hay menos que mantener.                                              |
| Monorepo     | Turborepo + Bun                              | Un repo, builds en caché, paquetes compartidos. Escala de un producto a seis.                                |
| Arquitectura | DDD / hexagonal, cuando aplica               | Estructura donde el dominio es complejo. En un CRUD, no.                                                     |

**Nota de cierre de sección:**

> ¿Tu equipo ya trabaja con Next.js, Nest o AWS? También construimos ahí. Lo de arriba es lo que elegimos cuando empezamos de cero.

---

## 8. Proceso

**Eyebrow:** `Cómo trabajamos`

**H2:**

> # Sin sorpresas al final del mes

**Subtítulo:**

> Un proceso corto, visible y aburrido en el buen sentido. Sabes qué se está construyendo, qué falta y cuánto queda.

### 01 — Conversación

Una llamada de 45 minutos. Nos cuentas qué quieres construir y para quién. Salimos de ahí con un diagnóstico honesto: si el proyecto tiene sentido, si somos el equipo correcto y si hay algo que deberías resolver antes de escribir una línea de código.

### 02 — Discovery

Una a dos semanas. Definimos alcance, riesgos técnicos y el camino más corto a algo usable. Entregamos un documento con arquitectura propuesta, hitos y precio cerrado. Si después de eso decides no seguir, el documento es tuyo igual.

### 03 — Sprints con demo

Ciclos de una o dos semanas con alcance fijo. Cada sprint cierra con una demo de lo que funciona, no con un PDF de estado. El entorno de staging está arriba desde la primera semana: entras cuando quieras.

### 04 — QA y lanzamiento

Pruebas automatizadas donde importan, revisión manual de los flujos críticos, y despliegue con rollback listo. Lanzamos con monitoreo activo, no cruzando los dedos.

### 05 — Después del lanzamiento

Te entregamos repo, infraestructura y documentación a tu nombre. Si quieres que sigamos, hay soporte y evolución mensual. Si quieres seguir solo, dejamos todo listo para que tu equipo lo tome sin llamarnos.

---

## 9. Por qué Niway

**Eyebrow:** `Por qué nosotros`

**H2:**

> # Para equipos que prefieren enviar a esperar

### Card 1 — Hablas con quien programa

No hay account manager traduciendo tu problema. La persona que entiende tu negocio es la misma que escribe el código. Menos ruido, decisiones más rápidas y menos cosas que se pierden en el camino.

### Card 2 — Somos chicos y eso es la ventaja

No tenemos veinte juniors que llenar de horas. Somos un equipo senior y ajustado, y por eso podemos ser exigentes con lo que aceptamos. Si tu proyecto no es para nosotros, te lo decimos y te recomendamos a alguien mejor.

### Card 3 — Código que sobrevive al proyecto

Tipado estricto, pruebas donde protegen algo real, documentación que alguien puede leer. Escribimos pensando en el dev que va a tocar esto en un año, aunque no seamos nosotros.

### Card 4 — Todo queda a tu nombre

Repo, dominio, cuentas de infraestructura, secretos, pipelines. Nada de "nosotros lo hosteamos". No queremos que te quedes por dependencia: queremos que te quedes porque funcionó.

---

## 10. Equipo

**Eyebrow:** `Quiénes somos`

**H2:**

> # Gente con oficio, no un pool de recursos

**Subtítulo:**

> Niway es un núcleo pequeño y una red de especialistas que conocemos y con los que hemos trabajado. Cuando un proyecto necesita profundidad en una plataforma, traemos a la persona que la domina de verdad.

### Cristian Sotomayor — Fundador y líder técnico

Full-stack senior con foco en producto. Construye web, móvil y escritorio, y define la arquitectura de todo lo que sale de Niway. Ha trabajado en producto para MGM Resorts (vía Superformula), 2ULaundry y TruVideo, y mantiene un portafolio propio de productos en producción.
_TypeScript · TanStack Start · React Native · Electron · Cloudflare · PostgreSQL_

### Newton — Tech lead Android

Especialista en Android y Kotlin Multiplatform. Entra cuando el proyecto necesita una app Android de verdad: rendimiento, capa nativa y lógica compartida entre plataformas sin atajos.
_Kotlin · Kotlin Multiplatform · Jetpack Compose · Android_

### Angelo — Tech lead iOS

Especialista en iOS nativo. Se hace cargo cuando el producto vive de la experiencia en Apple: SwiftUI, APIs del sistema, rendimiento y publicación en App Store.
_Swift · SwiftUI · iOS · App Store_

**Cierre de sección:**

> Para todo lo demás tenemos una red de diseñadores, QA y especialistas en datos con los que ya trabajamos. No inflamos el equipo para inflar la factura.

> ⚠️ Falta el apellido de Newton y Angelo, y confirmar que están cómodos apareciendo. Si prefieren no salir todavía, usa solo la sección "red de especialistas" sin nombres.

---

## 11. Laboratorio / trabajo propio

**Eyebrow:** `Nuestro laboratorio`

**H2:**

> # Probamos el stack en nuestros propios productos primero

**Subtítulo:**

> Construimos y mantenemos producto propio. No es portafolio decorativo: es donde rompemos cosas antes de proponértelas.

- **Laqi** — Servidor de mock APIs local con panel de control, distribuido por npm. Para equipos que necesitan trabajar sin depender del backend.
- **Tapuy** — Herramienta para que candidatos organicen sus procesos de postulación: entrevistas, empresas y contactos en un solo lugar.
- **Rakoi** — Divisor de gastos multi-moneda para grupos y viajes.
- **Rikuchiy** — Plataforma de transparencia y rendición de cuentas política.
- **Winku** — Ecosistema de perfiles y presencia digital para negocios.

**Cierre:**

> Todo esto corre sobre el mismo stack que te proponemos: TypeScript, edge, tipado de punta a punta. Si algo no aguanta, nos enteramos nosotros primero.

> ⚠️ Publica solo los que ya tengan algo visitable o una demo. Un producto listado sin link vale menos que no listarlo.

---

## 12. Modalidades de trabajo

**Eyebrow:** `Cómo contratarnos`

**H2:**

> # Tres formas de trabajar juntos

### Proyecto cerrado

Alcance definido, precio cerrado, fecha de entrega. Ideal para MVPs, lanzamientos y rediseños con un objetivo claro.
**Empieza con:** un discovery de una a dos semanas.

### Equipo dedicado

Uno o más ingenieros senior integrados a tu equipo por meses. Ideal cuando el roadmap es largo o cambia seguido.
**Empieza con:** dos semanas de prueba, sin permanencia.

### Consultoría técnica

Auditoría de arquitectura, revisión de stack, plan de migración o segunda opinión antes de una decisión cara.
**Empieza con:** una sesión y un documento con recomendaciones priorizadas.

**Nota de precio (opcional, muy rebelde y muy efectiva):**

> No publicamos tarifas por hora porque cobramos por alcance, no por tiempo sentado. En la primera llamada te damos un rango realista. Si tu presupuesto no alcanza, te lo decimos ahí mismo y no te hacemos perder tres reuniones.

---

## 13. Preguntas frecuentes

**¿Trabajan con clientes fuera de Perú?**
Sí. Trabajamos en remoto con equipos en LATAM y Estados Unidos, y nos ajustamos a zonas horarias de América. Facturamos desde Niway S.A.C.

**¿Cuánto cuesta un proyecto?**
Depende del alcance, y cualquiera que te dé un número antes de escucharte está adivinando. Después de la primera llamada te damos un rango; después del discovery, un precio cerrado.

**¿En cuánto tiempo puedo tener algo funcionando?**
Un MVP acotado suele estar en producción entre seis y diez semanas. Verás algo funcionando en staging desde la primera o segunda semana.

**¿Qué pasa si ya tengo código o un equipo?**
Es el escenario más común. Entramos a tu repo, revisamos qué se puede rescatar y te decimos con franqueza qué conviene reescribir y qué no. Reescribir todo casi nunca es la respuesta correcta.

**¿Puedo quedarme con el código?**
Es tuyo desde el primer commit. El repo, el dominio y las cuentas de infraestructura están a tu nombre, no al nuestro.

**¿Hacen diseño también?**
Hacemos diseño de producto e interfaz sobre un sistema de diseño propio. Para marca completa o ilustración trabajamos con diseñadores de nuestra red.

**¿Y si necesitan una tecnología que no está en su stack?**
Te lo decimos. Si es algo que dominamos aunque no sea nuestro default (Next.js, NestJS, AWS, Flutter), lo hacemos. Si no lo dominamos, te conectamos con alguien que sí, antes que aprender a tu costa.

**¿Firman NDA?**
Sí, sin problema. Envíanos el tuyo o te mandamos el nuestro.

---

## 14. CTA final

**H2:**

> # ¿Tienes algo en mente?

**Subcopy:**

> Cuéntanos qué quieres construir. Te decimos con honestidad si somos el equipo correcto, qué haríamos distinto y cuánto costaría. Sin pitch, sin presión, sin cinco reuniones antes de una respuesta.

**CTAs:**

- Primario: `Cuéntanos tu proyecto →`
- Secundario: `Agenda una llamada`

**Datos de contacto:**

|           |                             |
| --------- | --------------------------- |
| Email     | contacto@niway.dev          |
| LinkedIn  | linkedin.com/company/niway  |
| Base      | Lima, Perú · Trabajo remoto |
| Respuesta | Menos de 24 horas hábiles   |

---

## 15. Formulario de contacto (microcopy)

**Título:** Cuéntanos tu proyecto
**Bajada:** Mientras más contexto nos des, más útil será nuestra primera respuesta.

| Campo       | Label                             | Placeholder                                                                                  |
| ----------- | --------------------------------- | -------------------------------------------------------------------------------------------- |
| Nombre      | Tu nombre                         |                                                                                              |
| Email       | Email                             | tu@empresa.com                                                                               |
| Empresa     | Empresa _(opcional)_              |                                                                                              |
| Tipo        | ¿Qué necesitas?                   | Producto nuevo / Continuar algo existente / Refuerzo de equipo / Consultoría / Todavía no sé |
| Descripción | Cuéntanos un poco                 | ¿Qué quieres construir, para quién y qué te está bloqueando hoy?                             |
| Plazo       | ¿Para cuándo?                     | Lo antes posible / En 1-3 meses / En 3-6 meses / Estoy explorando                            |
| Presupuesto | Rango de presupuesto _(opcional)_ | Nos ayuda a no hacerte perder el tiempo                                                      |

**Texto bajo el botón:**

> No compartimos tus datos con nadie ni te vamos a meter a una lista de correos.

**Botón:** `Enviar →`
**Estado enviando:** `Enviando…`
**Éxito:** ¡Listo! Recibimos tu mensaje. Te respondemos en menos de 24 horas hábiles.
**Error:** Algo falló al enviar. Escríbenos directo a contacto@niway.dev y lo resolvemos por ahí.

---

## 16. Footer

**Descriptor:**

> Diseñamos y construimos productos digitales, desde el primer boceto hasta producción.

**Columnas:**

| Servicios              | Empresa         | Contacto           |
| ---------------------- | --------------- | ------------------ |
| Aplicaciones web       | Cómo trabajamos | contacto@niway.dev |
| Aplicaciones móviles   | Nuestro stack   | LinkedIn           |
| Backend y APIs         | Equipo          | Lima, Perú         |
| Infraestructura y edge | Laboratorio     |                    |
| Refuerzo de equipo     |                 |                    |

**Línea legal:**

> © 2026 Niway S.A.C. · Lima, Perú

**Easter egg de marca (opcional, en pequeño junto al logo):**

> _nina_ (fuego) + _suway_ (robar)

---

## 17. Estados y páginas de sistema

**404:**

> ### Esta página se apagó
>
> El enlace que seguiste no existe o cambió de lugar. Volvamos al inicio.
> `Ir al inicio →`

**500:**

> ### Se nos quemó algo
>
> Falló algo de nuestro lado. Ya nos enteramos. Intenta de nuevo en un momento.

**Estado vacío genérico:**

> Todavía no hay nada acá.

**Cookies (si las necesitas):**

> Usamos cookies solo para saber qué páginas se visitan. Nada de rastreo entre sitios ni publicidad.
> `Aceptar` · `Solo las necesarias`

---

## 18. SEO y metadatos

**Title:**
`Niway — Estudio de producto digital | Web, móvil y backend`

**Meta description (155 caracteres):**
`Estudio de producto senior en Lima. Construimos apps web, móviles y el backend que las sostiene. TypeScript de punta a punta, edge-first. Hablas con quien programa.`

**OG title:**
`Robamos el fuego. Tú lanzas el producto.`

**OG description:**
`Niway es un estudio de producto pequeño y senior. Web, móvil, backend e infraestructura, sin capas intermedias ni promesas infladas.`

**Palabras clave a las que apuntar (para blog o secciones futuras):**
desarrollo de software Perú · desarrollo de producto digital Lima · equipo de desarrollo senior remoto · desarrollo web TypeScript · desarrollo de apps móviles Perú

---

## 19. Versión en inglés (strings clave)

**Hero H1:**

> We steal fire. You launch the product.

**Hero subcopy:**

> We design and build digital products: web, mobile, and the backend that holds them together. A small senior team with no layers in between. You talk to the people writing the code, from day one to production.

**Hero bullets:**

- You talk to the engineers. No account manager in the middle.
- Fixed scope per sprint, working demo every week. You see progress, not a progress report.
- The repo, the domain, and the infrastructure are yours. Always.

**Services H2:**

> From first sketch to production

**Service cards:**

| ES                                 | EN                             |
| ---------------------------------- | ------------------------------ |
| Aplicaciones web                   | Web applications               |
| Aplicaciones móviles               | Mobile applications            |
| Backend y APIs                     | Backend & APIs                 |
| Infraestructura y edge             | Infrastructure & edge          |
| Escritorio y herramientas internas | Desktop & internal tools       |
| Refuerzo de equipo y consultoría   | Team augmentation & consulting |

**Stack H2:**

> A stack we chose, not one we inherited

**Process H2:**

> No surprises at the end of the month

**Why us H2:**

> Built for teams who'd rather ship than wait

**Final CTA H2:**

> Have something in mind?

**Final CTA subcopy:**

> Tell us what you want to build. We'll tell you honestly whether we're the right team, what we'd do differently, and what it would cost. No pitch, no pressure.

**CTA buttons:**

| ES                    | EN                         |
| --------------------- | -------------------------- |
| Cuéntanos tu proyecto | Tell us about your project |
| Cómo trabajamos       | How we work                |
| Agenda una llamada    | Book a call                |

---

## 20. Orden de secciones sugerido

1. Hero
2. Franja de contexto
3. Servicios
4. Stack ← **sección nueva, es tu diferenciador principal**
5. Proceso
6. Por qué Niway
7. Equipo ← **sección nueva, es lo que hace que un estudio chico gane confianza**
8. Laboratorio
9. Modalidades
10. FAQ
11. CTA final
12. Footer

La landing actual tiene 4 secciones. Esta tiene 12, pero cada una responde a una objeción real que alguien tiene antes de escribirte. Si necesitas recortar, lo primero que sale es Modalidades; lo último que sale es Equipo.
