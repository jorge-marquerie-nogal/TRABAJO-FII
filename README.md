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

La distribución se realiza por áreas de responsabilidad complementarias, buscando una persona responsable por cada ámbito y coordinación entre producto, tecnología y comunicación. Los perfiles personales son plantillas pendientes de completar con información real y autorizada.

| Integrante | Rol | Responsabilidad principal |
| --- | --- | --- |
| Integrante 1 | **CEO** | Definir visión y estrategia, coordinar operaciones, cultura y desarrollo del negocio. |
| Integrante 2 | **CTO** | Dirigir la arquitectura tecnológica, la metodología de seguridad y la calidad técnica. |
| Integrante 3 | **CPO** | Priorizar el producto y su roadmap a partir de las necesidades de clientes y usuarios. |
| Integrante 4 | **CMO** | Gestionar posicionamiento, comunicación, contenidos y estrategia de marketing. |
| Integrante 5 | **UX/UI Lead** | Liderar investigación de usuarios, diseño de interfaces, accesibilidad y experiencia de producto. |

El UX/UI Lead trabaja en coordinación directa con el CPO. El CTO colabora con el CPO para que la evolución del producto sea técnicamente viable y segura; CMO y CEO alinean comunicación y objetivos de negocio.

## 3. Tecnologías utilizadas

| Tecnología o herramienta | Uso y justificación |
| --- | --- |
| **HTML5** | Estructura semántica y accesible de la portada y las páginas de contenido. |
| **CSS3** | Sistema visual compartido: variables de color, tipografía, componentes, Flexbox/Grid y adaptación responsive. |
| **JavaScript** | No se utiliza en la versión actual. La web es principalmente informativa y puede funcionar sin lógica de cliente. Se añadiría solo si una función futura lo requiere, por ejemplo, interacciones dinámicas; el envío del formulario necesitará además un servicio de backend. |
| **Visual Studio Code** | Entorno de edición para mantener páginas y estilos del proyecto. |
| **Git** | Control de versiones para registrar cambios y facilitar el trabajo coordinado. |
| **GitHub** | Repositorio remoto para compartir el código, revisar cambios y mantener el historial del proyecto. |
| **GitHub Pages** | Opción de alojamiento estático adecuada para publicar este sitio sin backend. El despliegue debe configurarse y verificarse en el repositorio antes de considerarlo publicado. |

## 4. Selección de socios

Las alianzas pueden ampliar capacidades, aportar conocimiento especializado y acercar el proyecto a la comunidad tecnológica. Se priorizarían:

- Empresas tecnológicas con experiencia complementaria en infraestructura, servicios cloud o desarrollo seguro.
- Universidades y centros de investigación que impulsen formación, investigación aplicada o divulgación.
- Asociaciones profesionales y comunidades de ciberseguridad con prácticas éticas y responsables.

La selección debe basarse en compatibilidad de valores, competencia demostrable, protección de información, transparencia sobre conflictos de interés y cumplimiento de acuerdos. La página de colaboradores contiene marcadores de posición: **no representa alianzas confirmadas**. Solo se publicarán nombres o logotipos con autorización y una relación verificada.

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

GitHub Pages puede servir la web estática desde la raíz o desde una carpeta configurada en el repositorio. Antes de publicar, hay que seleccionar la fuente de despliegue en la configuración de Pages y comprobar en la URL publicada la portada, hojas de estilo y enlaces internos. La configuración de publicación no se da por hecha en este documento; debe verificarse en GitHub.

El formulario de contacto es actualmente una maqueta con el envío desactivado. Para recibir consultas se requiere conectar un endpoint seguro y actualizar la información de privacidad antes de habilitarlo.

### Diseño responsive

Las páginas comparten variables CSS y componentes para evitar estilos divergentes. Flexbox y Grid organizan navegación, tarjetas y contenido; las media queries reorganizan las columnas en pantallas estrechas. Las tablas pueden desplazarse horizontalmente en móviles y se contemplan estados de foco y movimiento reducido.

## 7. Conclusiones

La práctica permitió convertir una idea de startup en una estructura web coherente, con una propuesta de valor, responsabilidades de equipo y páginas conectadas entre sí. También puso de manifiesto la importancia de planificar rutas relativas desde el inicio, reutilizar un sistema de estilos y revisar la experiencia en pantallas pequeñas.

El proyecto sirve como base académica y demostrativa, no como servicio de ciberseguridad operativo. Antes de una publicación real será necesario completar los perfiles, confirmar socios, revisar legalmente los textos, definir precios comerciales y conectar de forma segura el formulario. La colaboración entre producto, tecnología, marketing y diseño es esencial para que el resultado sea útil, comprensible y responsable.
