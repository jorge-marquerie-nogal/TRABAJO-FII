# SecurEthic — Documento de Diseño Detallado (DDD)

## 1. Diseño del producto y propuesta de valor

### Visión

SecurEthic es una startup ficticia de ciberseguridad ética que ayuda a las organizaciones a entender y reducir su exposición a riesgos digitales. Su propuesta se basa en evaluar sistemas con autorización expresa, alcance acordado y recomendaciones prácticas, en lugar de limitarse a entregar hallazgos técnicos sin contexto.

### Servicios previstos

- **Auditorías de ciberseguridad:** revisión de aplicaciones, arquitectura, configuraciones e infraestructura para identificar debilidades y oportunidades de mejora.
- **Pentesting ético:** pruebas controladas sobre activos incluidos en un alcance aprobado por el cliente, con evidencias y medidas de remediación.
- **DevSecOps:** integración de prácticas y controles de seguridad en los procesos de desarrollo y entrega.
- **Protección de infraestructuras:** evaluación de riesgos y asesoramiento para fortalecer entornos tecnológicos propios o administrados por el cliente.

### Problema y valor diferencial

Las organizaciones pueden tener puntos ciegos, prioridades de remediación poco claras y controles de seguridad desconectados de sus procesos de desarrollo. SecurEthic propone combinar pruebas técnicas autorizadas con informes comprensibles, priorización según contexto y acompañamiento para corregir los riesgos. Cada trabajo debe acordar previamente activos, ventanas de prueba, reglas de actuación y contactos de emergencia.

El sitio web presenta los servicios, el equipo, colaboradores, vías de contacto e información legal. Los precios que aparecen en la página de producto son ficticios y orientativos; no constituyen una oferta vinculante.

## 2. Asignación de roles del equipo

La distribución se realiza por áreas de responsabilidad complementarias, buscando una persona responsable por cada ámbito y coordinación entre producto, tecnología y comunicación. Los perfiles personales se completan con información real y autorizada; las fotografías que falten quedan identificadas como pendientes.

| Integrante | Rol | Responsabilidad principal |
| --- | --- | --- |
| Integrante 1 | **CEO** | Definir visión y estrategia, coordinar operaciones, cultura y desarrollo del negocio. |
| Integrante 2 | **CTO** | Dirigir la arquitectura tecnológica, la metodología de seguridad y la calidad técnica. |
| Pablo Sánchez Azpitarte (integrante 3) | **CPO** | Priorizar el producto y su roadmap a partir de las necesidades de clientes y usuarios. |
| Integrante 4 | **CMO** | Gestionar posicionamiento, comunicación, contenidos y estrategia de marketing. |
| Integrante 5 | **UX/UI Lead** | Liderar investigación de usuarios, diseño de interfaces, accesibilidad y experiencia de producto. |

El UX/UI Lead trabaja en coordinación directa con el CPO. El CTO colabora con el CPO para que la evolución del producto sea técnicamente viable y segura; CMO y CEO alinean comunicación y objetivos de negocio.

## 3. Tecnologías utilizadas

| Tecnología o herramienta | Uso y justificación |
| --- | --- |
| **HTML5** | Estructura semántica y accesible de la portada y las páginas de contenido. |
| **CSS3** | Sistema visual compartido: variables de color, tipografía, componentes, Flexbox/Grid y adaptación responsive. |
| **JavaScript** | El selector orientativo de planes en `js/producto.js` actualiza la recomendación en el navegador sin enviar ni guardar datos. El formulario de contacto sigue pendiente de activar como demostración local. |
| **Visual Studio Code** | Entorno de edición para mantener páginas y estilos del proyecto. |
| **Git** | Control de versiones para registrar cambios y facilitar el trabajo coordinado. |
| **GitHub** | Repositorio remoto para compartir el código, revisar cambios y mantener el historial del proyecto. |
| **GitHub Pages** | Alojamiento estático de la web pública: [SecurEthic en GitHub Pages](https://jorge-marquerie-nogal.github.io/TRABAJO-FII/index.html). Debe verificarse tras cada integración. |

## 4. Selección de socios

Las alianzas pueden ampliar capacidades, aportar conocimiento especializado y acercar el proyecto a la comunidad tecnológica. Se priorizarían:

- Empresas tecnológicas con experiencia complementaria en infraestructura, servicios cloud o desarrollo seguro.
- Universidades y centros de investigación que impulsen formación, investigación aplicada o divulgación.
- Asociaciones profesionales y comunidades de ciberseguridad con prácticas éticas y responsables.

La selección debe basarse en compatibilidad de valores, competencia demostrable, protección de información, transparencia sobre conflictos de interés y cumplimiento de acuerdos. La página de colaboradores incluye referencias del sector: INCIBE, Hack The Box, S2 Grupo y Tarlogic. **No representan alianzas confirmadas** ni acuerdos comerciales. INCIBE es una institución de referencia; queda pendiente confirmar que el directorio cumple el requisito de cuatro empresas.

## 5. Organización y trabajo realizado

### Reparto funcional

- **CEO:** coordinación general, prioridades y coherencia de la propuesta.
- **CTO:** estructura técnica, hojas de estilo compartidas y criterios de seguridad.
- **CPO:** organización del contenido y alineación de las páginas con los servicios presentados.
- **CMO:** consistencia de marca, tono comercial y comunicación.
- **UX/UI Lead:** navegación, jerarquía visual, legibilidad y adaptación a distintos tamaños de pantalla.

### Flujo de trabajo

El trabajo se organiza en cambios pequeños sobre el repositorio común: acordar el alcance, implementar páginas y estilos, revisar enlaces y rutas, comprobar la presentación responsive y validar los cambios antes de integrarlos. La estructura actual separa la portada (`index.html`), las páginas secundarias (`public/`) y los estilos globales (`css/styles.css`) para facilitar mantenimiento y consistencia visual.

## 6. Problemas y soluciones

### Rutas absolutas y relativas

Una ruta relativa depende de la ubicación del archivo que la utiliza. La portada está en la raíz y enlaza la hoja de estilos mediante `css/styles.css`; las páginas dentro de `public/` utilizan `../css/styles.css`. Los enlaces entre páginas secundarias se mantienen relativos a esa carpeta. Evitar rutas que comiencen en `/` permite que los recursos sigan resolviendo cuando el sitio se aloja bajo una ruta de proyecto de GitHub Pages.

### Despliegue en GitHub Pages

GitHub Pages puede servir la web estática desde la raíz o desde una carpeta configurada en el repositorio. Antes de publicar, hay que seleccionar la fuente de despliegue en la configuración de Pages y comprobar en la URL publicada la portada, hojas de estilo y enlaces internos. La web ya está accesible en la URL publicada. Tras las modificaciones, corresponde comprobar que la nueva versión está desplegada.

El formulario de contacto es actualmente una maqueta con el envío desactivado. Para la práctica basta una validación y confirmación de demostración en JavaScript sin enviar ni almacenar información; un envío real queda fuera del alcance.

### Diseño responsive

Las páginas comparten variables CSS y componentes para evitar estilos divergentes. Flexbox y Grid organizan navegación, tarjetas y contenido; las media queries reorganizan las columnas en pantallas estrechas. Las tablas pueden desplazarse horizontalmente en móviles y se contemplan estados de foco y movimiento reducido.

## 7. Conclusiones

La práctica permitió convertir una idea de startup en una estructura web coherente, con una propuesta de valor, responsabilidades de equipo y páginas conectadas entre sí. También puso de manifiesto la importancia de planificar rutas relativas desde el inicio, reutilizar un sistema de estilos y revisar la experiencia en pantallas pequeñas.

El proyecto sirve como base académica y demostrativa, no como servicio de ciberseguridad operativo. Antes de una publicación real será necesario completar los perfiles, verificar el directorio de empresas, revisar los textos legales, definir precios comerciales y conectar de forma segura el formulario si se tratara de un servicio real. La colaboración entre producto, tecnología, marketing y diseño es esencial para que el resultado sea útil, comprensible y responsable.

## 8. Definición y planificación del producto (CPO)

**Relación con la Práctica 1:** la investigación grupal trató el hacking ético. SecurEthic traslada estos conocimientos a un servicio ficticio de evaluaciones autorizadas, orientadas a detectar riesgos, priorizar hallazgos y facilitar su remediación. No se realizan pruebas reales desde esta web.

### Público objetivo y necesidades

| Segmento | Necesidad | Respuesta del servicio |
| --- | --- | --- |
| Pymes con presencia digital | Identificar riesgos y decidir qué corregir primero. | Informe ejecutivo y recomendaciones priorizadas. |
| Equipos de desarrollo | Validar seguridad antes de lanzar versiones. | Evaluación de aplicaciones y APIs e integración de prácticas DevSecOps. |
| Responsables de tecnología | Conocer la exposición de activos de su organización. | Evaluaciones con alcance acordado y seguimiento según modalidad. |

### Modelo de negocio y entregables

El modelo es B2B, mediante contratación de servicios bajo presupuesto conforme al alcance, no una suscripción SaaS ya operativa. Se mantienen los tres planes ficticios publicados por el equipo: Esencial (1.490 EUR orientativos), Profesional (3.900 EUR orientativos) y A medida (desde 7.500 EUR). Se prevén ingresos por evaluaciones y trabajos de seguimiento acordados individualmente. Los entregables son un informe ejecutivo, un plan de corrección y orientación de seguimiento según el alcance. No se prometen resultados hasta definir la autorización y las condiciones del servicio.

### Requisitos y criterios de aceptación

| Requisito | Criterio |
| --- | --- |
| Mostrar el público objetivo | La página presenta los tres segmentos y sus necesidades. |
| Explicar los entregables | Se muestran las tres categorías de resultados y su alcance. |
| Orientar al usuario sobre los planes | Elegir un alcance actualiza la recomendación y sus precios de referencia. |
| Mantener la privacidad | El selector no solicita datos personales ni realiza peticiones de red. |
| Funcionar sin JavaScript | La tabla de planes sigue siendo accesible; se informa de que el selector requiere JavaScript. |
| Mantener coherencia visual | Se reutiliza `css/styles.css` sin dependencias externas. |

### Roadmap propuesto

1. **MVP académico:** definir el servicio, público objetivo, resultados, planes orientativos y selector local de modalidades.
2. **Validación futura:** comprobar claridad con usuarios de prueba y contrastar el alcance con CTO y UX/UI Lead; ajustar requisitos según resultados.
3. **Evolución opcional:** estudiar un área del cliente para consultar informes y seguir correcciones. No se ha implementado y no pertenece a la versión estática.

### Coordinación y aportaciones

El CPO contribuye a traducir necesidades en requisitos, definir la oferta y priorizar el roadmap. Su trabajo requiere coordinación con el CEO (estrategia), CTO (viabilidad y seguridad), CMO (comunicación) y UX/UI Lead (usabilidad). El perfil CPO utiliza datos autorizados del estudiante e incorpora su fotografía real en `assets/images/integrante3.jpg`.

### Decisiones técnicas y comprobaciones realizadas

- HTML semántico con secciones identificadas por encabezados, etiqueta del selector y área de resultados con `role="status"`.
- JavaScript nativo: un objeto contiene las recomendaciones y una función devuelve el texto correspondiente. Un evento `change` actualiza el resultado mediante `textContent`.
- El script se carga con `defer` y el enlace relativo `../js/producto.js`; no se modifica la hoja CSS global.
- Se comprobó localmente la sintaxis con Node.js; se probó la lógica con un DOM simulado: estado inicial, tres modalidades, valor desconocido, propiedad heredada, regreso al estado vacío y página sin elementos. Se verificaron los identificadores y referencias del selector.
- Se detectó el riesgo de que una clase CSS con `display:grid` anulara el atributo `hidden` del selector. Se colocó el atributo en un contenedor exterior sin esa clase; así la tabla funciona incluso sin JavaScript.
- Queda pendiente comprobar la integración efectiva con GitHub Pages y la visualización móvil en un navegador después de la incorporación al repositorio.

### Uso de inteligencia artificial

Se utilizó IA como asistencia para preparar los borradores del perfil, las secciones de producto, el selector JavaScript, las pruebas locales y la documentación. El estudiante debe revisar el código, entender la lógica, realizar las tareas y registrar sus pruebas y decisiones reales. No se atribuyen aprendizajes personales ni contribuciones no realizadas.

## 9. Sitemap y arquitectura

El mapa refleja las páginas presentes y sus relaciones de navegación. La página legal incluye condiciones, privacidad y FAQ.

```mermaid
flowchart TD
    I["Inicio · index.html"] --> P["Servicios · product.html"]
    I --> E["Equipo · team.html"]
    I --> C["Contacto · contact.html"]
    I --> S["Colaboradores · partners.html"]
    I --> B["Blog · blog.html"]
    I --> L["Legal y FAQ · legal.html"]
    E --> A1["CEO · integrante1.html"]
    E --> A2["CTO · integrante2.html"]
    E --> A3["CPO · integrante3.html"]
    E --> A4["CMO · integrante4.html"]
    E --> A5["UX/UI Lead · integrante5.html"]
    P --> C
    S --> B
    S --> C
    C --> L
```

Arquitectura de la web con la aportación CPO: portada en la raíz, páginas en `public/`, imágenes reales en `assets/images/`, hoja de estilos común en `css/styles.css`, lógica de producto en `js/producto.js` y este DDD en `README.md`. Las pruebas locales se encuentran en `tests/producto.test.cjs` y se ejecutan con Node.js; el sitio no necesita Node.js para funcionar.
