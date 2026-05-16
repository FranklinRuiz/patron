import type { Pattern } from '../types'

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

const build = (
  sectionNumber: number,
  category: string,
  subcategory: string,
  entries: [string, string][],
): Pattern[] =>
  entries.map(([problem, solution], i) => ({
    id: `${sectionNumber}-${slug(subcategory)}-${i}`,
    problem,
    solution,
    category,
    categorySlug: slug(category),
    subcategory,
    sectionNumber,
  }))

export const ALL_PATTERNS: Pattern[] = [
  // ─── 01 · Patrones de Diseño ───────────────────────────────────────────────
  ...build(1, '01 · Patrones de Diseño', 'Creacionales', [
    ['Necesito una sola instancia global', 'Singleton'],
    ['La subclase debe decidir qué objeto crear', 'Factory Method'],
    ['Necesito crear familias de objetos relacionados', 'Abstract Factory'],
    ['Mi constructor tiene demasiados parámetros', 'Builder'],
    ['Crear el objeto es costoso, prefiero clonarlo', 'Prototype'],
    ['Reutilizar objetos pesados en lugar de crearlos cada vez', 'Object Pool'],
    ['Quiero invertir las dependencias de una clase', 'Dependency Injection'],
    ['Crear el objeto solo cuando se necesite por primera vez', 'Lazy Initialization'],
    ['Necesito varias instancias controladas por clave', 'Multiton'],
    ['Quiero constructores con nombres descriptivos', 'Static Factory'],
  ]),
  ...build(1, '01 · Patrones de Diseño', 'Estructurales', [
    ['La interfaz de una librería no encaja con la mía', 'Adapter'],
    ['Quiero separar abstracción de implementación', 'Bridge'],
    ['Necesito tratar objetos simples y compuestos igual', 'Composite'],
    ['Quiero añadir comportamiento sin modificar la clase', 'Decorator'],
    ['Un subsistema es demasiado complejo de usar directamente', 'Facade'],
    ['Tengo miles de objetos pequeños casi iguales', 'Flyweight'],
    ['Necesito controlar el acceso a un objeto', 'Proxy'],
    ['Quiero encapsular código en un namespace propio', 'Module'],
    ['Necesito etiquetar clases sin añadir comportamiento', 'Marker'],
    ['Quiero proteger el estado interno de una clase', 'Private Class Data'],
  ]),
  ...build(1, '01 · Patrones de Diseño', 'Comportamiento', [
    ['Varios objetos deben enterarse cuando algo cambia', 'Observer'],
    ['Tengo un if/else que no para de crecer', 'Strategy'],
    ['Necesito encapsular operaciones como objetos', 'Command'],
    ['El comportamiento cambia según el estado del objeto', 'State'],
    ['Tengo pasos que deben procesarse en cadena', 'Chain of Responsibility'],
    ['Los objetos están demasiado acoplados entre sí', 'Mediator'],
    ['Necesito deshacer operaciones', 'Memento'],
    ['Quiero recorrer una colección sin exponer su estructura', 'Iterator'],
    ['Hay un algoritmo con pasos fijos y pasos variables', 'Template Method'],
    ['Necesito operar sobre una estructura sin modificarla', 'Visitor'],
    ['Tengo una gramática que necesito interpretar', 'Interpreter'],
    ['Quiero eliminar los null checks de mi código', 'Null Object'],
    ['Tengo reglas de negocio combinables y reutilizables', 'Specification'],
    ['Quiero desacoplar el emisor del receptor de un evento', 'Publish/Subscribe'],
    ['Múltiples agentes construyen una solución colaborativa', 'Blackboard'],
    ['Quiero compartir comportamiento entre clases sin herencia', 'Servant'],
  ]),

  // ─── 02 · Patrones Arquitectónicos ────────────────────────────────────────
  ...build(2, '02 · Patrones Arquitectónicos', 'Monolítica', [
    ['Quiero separar UI, lógica y datos en capas', 'Layered Architecture'],
    ['Quiero módulos desacoplados pero un solo deploy', 'Modular Monolith'],
    ['Quiero puertos y adaptadores pero sin distribuir', 'Hexagonal Monolith'],
  ]),
  ...build(2, '02 · Patrones Arquitectónicos', 'Distribuida', [
    ['Quiero servicios pequeños e independientes', 'Microservices'],
    ['Tengo servicios empresariales compartidos', 'SOA'],
    ['Los componentes se comunican por eventos', 'Event-Driven Architecture'],
    ['No quiero gestionar servidores', 'Serverless'],
    ['Necesito escalar particionando el espacio de datos', 'Space-Based'],
    ['Los nodos son equivalentes sin servidor central', 'Peer-to-Peer'],
  ]),
  ...build(2, '02 · Patrones Arquitectónicos', 'Empresarial', [
    ['Quiero aislar el dominio de la infraestructura', 'Hexagonal Architecture'],
    ['Las dependencias deben apuntar siempre al dominio', 'Clean Architecture'],
    ['Quiero capas concéntricas alrededor del dominio', 'Onion Architecture'],
    ['Necesito puertos de entrada y salida explícitos', 'Ports and Adapters'],
    ['Las lecturas y escrituras tienen requisitos distintos', 'CQRS'],
    ['El historial de eventos es la fuente de verdad', 'Event Sourcing'],
    ['Quiero modelar el software según el lenguaje del negocio', 'DDD'],
    ['Cada tipo de cliente necesita su propia API', 'BFF'],
    ['Necesito un punto de entrada único para todas las APIs', 'API Gateway'],
    ['Quiero capacidades auxiliares junto a cada servicio', 'Sidecar'],
    ['Migro un monolito de forma incremental', 'Strangler Fig'],
    ['Quiero unidades aisladas y replicables', 'Cell-Based Architecture'],
  ]),
  ...build(2, '02 · Patrones Arquitectónicos', 'Frontend', [
    ['Necesito separar modelo, vista y controlador', 'MVC'],
    ['El presenter maneja toda la lógica de presentación', 'MVP'],
    ['Quiero bindear datos automáticamente a la vista', 'MVVM'],
    ['Quiero flujo de datos unidireccional', 'Flux'],
    ['Quiero estado global centralizado', 'Redux'],
    ['Cada equipo dueño de su propio frontend', 'Micro Frontends'],
    ['JS + APIs + markup estático sin servidor', 'JAMStack'],
    ['Solo hidratar los componentes interactivos', 'Island Architecture'],
  ]),

  // ─── 03 · Integración Empresarial (EIP) ───────────────────────────────────
  ...build(3, '03 · Integración Empresarial (EIP)', 'Mensajería', [
    ['Necesito un canal de comunicación entre aplicaciones', 'Message Channel'],
    ['Un emisor, un único receptor', 'Point-to-Point Channel'],
    ['Un emisor, múltiples receptores', 'Publish-Subscribe Channel'],
    ['Los mensajes que fallan no deben perderse', 'Dead Letter Channel'],
    ['Los mensajes malformados deben aislarse', 'Invalid Message Channel'],
    ['Necesito garantizar la entrega aunque el sistema falle', 'Guaranteed Delivery'],
    ['Varios sistemas comparten un bus de mensajes', 'Message Bus'],
    ['Necesito un intermediario que gestione los mensajes', 'Message Broker'],
    ['Varios consumidores procesan mensajes en paralelo', 'Competing Consumers'],
    ['Quiero distribuir eventos del dominio', 'Event Bus'],
  ]),
  ...build(3, '03 · Integración Empresarial (EIP)', 'Routing', [
    ['La ruta depende del contenido del mensaje', 'Content-Based Router'],
    ['La ruta depende de reglas externas', 'Message Router'],
    ['Debo enviar el mismo mensaje a varios destinatarios', 'Recipient List'],
    ['Un mensaje compuesto debe dividirse en partes', 'Splitter'],
    ['Debo combinar mensajes relacionados en uno', 'Aggregator'],
    ['El mensaje debe pasar por una serie dinámica de pasos', 'Routing Slip'],
    ['Las rutas se configuran en tiempo real', 'Dynamic Router'],
    ['Los mensajes llegan desordenados y debo reordenarlos', 'Resequencer'],
  ]),
  ...build(3, '03 · Integración Empresarial (EIP)', 'Transformación', [
    ['Debo convertir el formato A al formato B', 'Message Translator'],
    ['Necesito un modelo de datos común entre sistemas', 'Canonical Data Model'],
    ['Debo añadir metadatos al mensaje sin modificar su cuerpo', 'Envelope Wrapper'],
    ['La carga útil es demasiado pesada para viajar en el mensaje', 'Claim Check'],
    ['Necesito enriquecer el mensaje con datos externos', 'Content Enricher'],
    ['Debo eliminar datos irrelevantes del mensaje', 'Content Filter'],
  ]),
  ...build(3, '03 · Integración Empresarial (EIP)', 'Endpoints', [
    ['Quiero una fachada de mensajería para el dominio', 'Messaging Gateway'],
    ['Un servicio debe activarse al recibir un mensaje', 'Service Activator'],
    ['El consumidor consulta el canal periódicamente', 'Polling Consumer'],
    ['El consumidor reacciona cuando llega un mensaje', 'Event-Driven Consumer'],
    ['Necesito interceptar y rastrear mensajes entre servicios', 'Smart Proxy'],
  ]),

  // ─── 04 · Microservicios ───────────────────────────────────────────────────
  ...build(4, '04 · Microservicios', 'Resiliencia', [
    ['El servicio que llamo está caído y no quiero bloquearlo', 'Circuit Breaker'],
    ['La llamada falla esporádicamente', 'Retry'],
    ['No quiero esperar indefinidamente una respuesta', 'Timeout'],
    ['Un fallo no debe propagarse a otros servicios', 'Bulkhead'],
    ['Necesito devolver algo útil aunque falle', 'Fallback'],
    ['Un cliente abusa de mi servicio', 'Rate Limiter'],
    ['Debo reducir la carga gradualmente', 'Throttling'],
    ['Necesito saber si un servicio está vivo', 'Health Check'],
    ['Varias instancias necesitan un coordinador', 'Leader Election'],
  ]),
  ...build(4, '04 · Microservicios', 'Datos distribuidos', [
    ['Cada servicio necesita su propia base de datos', 'Database per Service'],
    ['Varios servicios comparten una BD de forma controlada', 'Shared Database'],
    ['Necesito transacciones que abarquen varios servicios', 'Saga'],
    ['Debo garantizar que el evento se publique tras guardar', 'Outbox Pattern'],
    ['Necesito capturar cambios en la BD como eventos', 'CDC'],
    ['Debo agregar datos de varios servicios en una sola respuesta', 'API Composition'],
    ['Las lecturas y escrituras tienen modelos distintos', 'CQRS'],
    ['El historial de cambios es la fuente de verdad', 'Event Sourcing'],
  ]),
  ...build(4, '04 · Microservicios', 'Comunicación', [
    ['Necesito un punto de entrada único', 'API Gateway'],
    ['Los servicios deben registrarse para ser encontrados', 'Service Registry'],
    ['Los servicios se localizan dinámicamente', 'Service Discovery'],
    ['Necesito un proxy auxiliar junto a cada servicio', 'Sidecar'],
    ['Necesito controlar el tráfico de salida hacia externos', 'Ambassador'],
    ['Dos dominios distintos deben comunicarse sin contaminarse', 'Anti-Corruption Layer'],
    ['Cada canal de cliente necesita su propia API', 'Backend for Frontend'],
  ]),
  ...build(4, '04 · Microservicios', 'Deployment', [
    ['Necesito cambiar de versión de forma instantánea', 'Blue-Green'],
    ['Quiero probar la nueva versión con un porcentaje de usuarios', 'Canary Release'],
    ['Actualizo instancias de forma gradual', 'Rolling Update'],
    ['Quiero activar features sin hacer un nuevo deploy', 'Feature Toggle'],
    ['Los servidores de producción no se modifican, se reemplazan', 'Immutable Server'],
  ]),

  // ─── 05 · Concurrencia ────────────────────────────────────────────────────
  ...build(5, '05 · Concurrencia', 'Producción-Consumo', [
    ['Quiero separar la producción del consumo de tareas', 'Producer-Consumer'],
    ['Múltiples lectores pueden leer, pero solo un escritor a la vez', 'Readers-Writers'],
    ['Crear hilos es costoso, prefiero reutilizarlos', 'Thread Pool'],
    ['Debo esperar una condición antes de actuar', 'Guarded Suspension'],
    ['Si el estado no es válido, ignoro la operación', 'Balking'],
  ]),
  ...build(5, '05 · Concurrencia', 'Asincronía', [
    ['Necesito un resultado que no está listo aún', 'Futures'],
    ['Quiero resolver o rechazar el resultado explícitamente', 'Promise'],
    ['Cada entidad tiene su propio buzón de mensajes', 'Actor Model'],
    ['Quiero invocar un método de forma asíncrona y desacoplada', 'Active Object'],
    ['Necesito planificar la ejecución de tareas', 'Scheduler'],
  ]),
  ...build(5, '05 · Concurrencia', 'Sincronización', [
    ['Necesito mutex y condición en un mismo objeto', 'Monitor Object'],
    ['Gestiono múltiples eventos I/O con un solo hilo despachador', 'Reactor'],
    ['Necesito I/O asíncrono con callback al completar', 'Proactor'],
    ['Quiero bloqueo perezoso eficiente sin sincronización doble', 'Double-Checked Locking'],
    ['Quiero eliminar condiciones de carrera desde el diseño', 'Immutable Object'],
    ['Cada hilo necesita su propio dato privado', 'Thread-Local Storage'],
  ]),

  // ─── 06 · Cloud Computing ─────────────────────────────────────────────────
  ...build(6, '06 · Cloud Computing', 'Cloud Native', [
    ['Necesito un proxy auxiliar junto a cada contenedor', 'Sidecar'],
    ['Necesito controlar el tráfico de salida hacia servicios externos', 'Ambassador'],
    ['Necesito normalizar la interfaz de un contenedor', 'Adapter'],
    ['Migro un sistema legado a cloud de forma incremental', 'Strangler Fig'],
    ['Necesito una red de comunicación entre servicios', 'Service Mesh'],
    ['Quiero un punto de entrada único para todas las APIs', 'API Gateway'],
    ['Quiero cortar llamadas a servicios caídos', 'Circuit Breaker'],
    ['La configuración no debe estar dentro del código', 'External Config Store'],
  ]),
  ...build(6, '06 · Cloud Computing', 'Kubernetes', [
    ['Necesito gestionar recursos personalizados como un controlador', 'Operator Pattern'],
    ['Debo preparar el entorno antes de que arranque el contenedor principal', 'Init Container'],
    ['Necesito un contenedor auxiliar dentro del mismo pod', 'Sidecar Container'],
    ['Varias instancias necesitan un coordinador único', 'Leader Election'],
    ['Quiero reconciliar el estado real con el estado deseado', 'Controller Pattern'],
    ['El sistema debe converger continuamente hacia el estado deseado', 'Reconciliation Loop'],
  ]),
  ...build(6, '06 · Cloud Computing', 'DevOps', [
    ['La infraestructura debe declararse como código versionable', 'Infrastructure as Code'],
    ['Git es la fuente de verdad operacional', 'GitOps'],
    ['Los servidores de producción no se modifican, se reemplazan', 'Immutable Infrastructure'],
    ['La configuración también debe estar versionada', 'Configuration as Code'],
    ['Necesito cambiar de versión de forma instantánea', 'Blue-Green Deployment'],
    ['Quiero desplegar de forma progresiva con métricas', 'Canary Deployment'],
  ]),

  // ─── 07 · Seguridad ───────────────────────────────────────────────────────
  ...build(7, '07 · Seguridad', 'Autenticación y Autorización', [
    ['Quiero delegar autorización sin compartir credenciales', 'OAuth 2.0'],
    ['Necesito autenticación federada sobre OAuth', 'OpenID Connect'],
    ['Quiero sesiones sin estado con tokens firmados', 'JWT'],
    ['Los permisos dependen del rol del usuario', 'RBAC'],
    ['Los permisos dependen de atributos del usuario y del recurso', 'ABAC'],
    ['No confío en ningún actor por defecto, ni interno', 'Zero Trust'],
    ['El usuario se autentica una vez para todos los sistemas', 'SSO'],
    ['Quiero una segunda capa de verificación de identidad', 'MFA'],
  ]),
  ...build(7, '07 · Seguridad', 'Seguridad Aplicativa', [
    ['Quiero que la seguridad sea parte del diseño desde el inicio', 'Secure by Design'],
    ['Necesito múltiples capas de defensa independientes', 'Defense in Depth'],
    ['Cada componente accede solo a lo mínimo necesario', 'Least Privilege'],
    ['Toda entrada externa podría ser maliciosa', 'Input Validation'],
    ['La salida podría inyectar código en el cliente', 'Output Encoding'],
    ['Necesito filtrar tráfico malicioso en la capa de API', 'API Security Gateway'],
    ['No quiero almacenar datos sensibles directamente', 'Tokenization'],
    ['Debo gestionar credenciales y secretos de forma segura', 'Secrets Management'],
  ]),
  ...build(7, '07 · Seguridad', 'Seguridad de APIs', [
    ['Necesito autenticación y throttling centralizado', 'API Gateway Security'],
    ['Quiero firmar peticiones con una clave compartida', 'HMAC Signature'],
    ['La misma petición no debe procesarse dos veces', 'Idempotency Key'],
    ['Quiero firma criptográfica de cada petición', 'Request Signing'],
    ['Debo evitar ataques de repetición', 'Nonce Pattern'],
  ]),

  // ─── 08 · Persistencia ────────────────────────────────────────────────────
  ...build(8, '08 · Persistencia', 'Acceso a Datos', [
    ['Quiero tratar la BD como una colección de dominio', 'Repository'],
    ['Necesito acceso directo a tabla o vista', 'DAO'],
    ['Quiero representar una consulta como un objeto', 'Query Object'],
    ['Una instancia por cada fila de la tabla', 'Row Data Gateway'],
    ['Una instancia gestiona toda la tabla', 'Table Data Gateway'],
    ['La lógica de negocio es procedural por operación', 'Transaction Script'],
  ]),
  ...build(8, '08 · Persistencia', 'Mapeo Objeto-Relacional', [
    ['El objeto sabe persistirse a sí mismo', 'Active Record'],
    ['Un mapper externo separa el objeto de la BD', 'Data Mapper'],
    ['Solo debe existir una instancia por entidad en la sesión', 'Identity Map'],
    ['Quiero registrar todos los cambios y hacer commit al final', 'Unit of Work'],
    ['Las relaciones se cargan solo cuando se accede a ellas', 'Lazy Loading'],
    ['Las relaciones se cargan desde el principio junto al objeto principal', 'Eager Loading'],
  ]),
  ...build(8, '08 · Persistencia', 'Bloqueo y Consistencia', [
    ['Detecto el conflicto en el momento de guardar', 'Optimistic Lock'],
    ['Bloqueo la fila durante toda la operación', 'Pessimistic Lock'],
    ['El bloqueo debe sobrevivir entre sesiones de usuario', 'Offline Lock'],
  ]),

  // ─── 09 · Testing ─────────────────────────────────────────────────────────
  ...build(9, '09 · Testing', 'Estructura', [
    ['Quiero una estructura clara para cada test', 'AAA (Arrange-Act-Assert)'],
    ['Prefiero lenguaje de negocio en mis tests', 'Given-When-Then'],
    ['Necesito más tests unitarios y menos E2E', 'Test Pyramid'],
    ['Quiero énfasis en tests de integración', 'Test Trophy'],
    ['Quiero detectar cambios inesperados en la salida', 'Snapshot Testing'],
    ['Comparo la salida actual contra una salida aprobada', 'Golden Master'],
  ]),
  ...build(9, '09 · Testing', 'Mocking', [
    ['Quiero verificar que se llamó a un método con los argumentos correctos', 'Mock'],
    ['Necesito que una dependencia devuelva datos predefinidos', 'Stub'],
    ['Quiero registrar llamadas reales sin modificar el comportamiento', 'Spy'],
    ['Necesito una implementación simplificada pero funcional', 'Fake'],
    ['Solo necesito un relleno sin comportamiento', 'Dummy'],
  ]),
  ...build(9, '09 · Testing', 'Integración', [
    ['Quiero verificar que dos servicios cumplen su contrato', 'Contract Testing'],
    ['El consumidor define el contrato que el proveedor debe cumplir', 'Consumer Driven Contract'],
    ['Necesito servicios reales en contenedores durante el test', 'Testcontainers'],
    ['Necesito simular APIs externas en los tests', 'WireMock'],
  ]),
  ...build(9, '09 · Testing', 'Automatización', [
    ['Quiero encapsular las interacciones con la UI', 'Page Object Model'],
    ['Prefiero modelar actores con tareas e interacciones', 'Screenplay Pattern'],
    ['El mismo test debe ejecutarse con distintos conjuntos de datos', 'Data-Driven Testing'],
    ['Los tests se describen con palabras clave reutilizables', 'Keyword-Driven Testing'],
  ]),

  // ─── 10 · UI/UX ───────────────────────────────────────────────────────────
  ...build(10, '10 · UI/UX', 'Componentes', [
    ['Quiero separar la lógica de la presentación', 'Container-Presenter'],
    ['Necesito envolver un componente con comportamiento adicional', 'Higher-Order Component'],
    ['Quiero compartir lógica entre componentes via prop función', 'Render Props'],
    ['Quiero lógica reutilizable sin necesidad de componentes extra', 'Hooks Pattern'],
    ['Varios componentes comparten estado de forma implícita', 'Compound Components'],
    ['Quiero construir desde átomos hasta páginas de forma sistemática', 'Atomic Design'],
    ['Quiero mostrar solo lo necesario en cada paso del flujo', 'Progressive Disclosure'],
  ]),
  ...build(10, '10 · UI/UX', 'Responsive', [
    ['Diseño primero para el móvil y luego escalo', 'Mobile First'],
    ['Layouts completamente distintos por breakpoint', 'Adaptive Layout'],
    ['Una rejilla fluida que se adapta al ancho disponible', 'Responsive Grid'],
  ]),

  // ─── 11 · Patrones Funcionales ────────────────────────────────────────────
  ...build(11, '11 · Patrones Funcionales', 'Datos', [
    ['No quiero mutar datos, prefiero crear nuevas versiones', 'Immutability'],
    ['La misma entrada siempre debe producir la misma salida', 'Pure Functions'],
    ['Un cálculo costoso no debe repetirse con los mismos argumentos', 'Memoization'],
    ['Solo evalúo una expresión cuando realmente se necesita', 'Lazy Evaluation'],
  ]),
  ...build(11, '11 · Patrones Funcionales', 'Funciones', [
    ['Necesito funciones que reciban o devuelvan otras funciones', 'Higher-Order Functions'],
    ['Quiero aplicar argumentos parcialmente, uno a uno', 'Currying'],
    ['Quiero encadenar funciones en modo pipe', 'Composition'],
  ]),
  ...build(11, '11 · Patrones Funcionales', 'Estructuras', [
    ['Necesito encapsular un efecto y encadenarlo limpiamente', 'Monads'],
    ['Quiero aplicar una función dentro de un contexto', 'Functors'],
    ['Los eventos son una colección que puedo transformar', 'Event Stream'],
    ['Necesito flujo asíncrono con control de backpressure', 'Reactive Streams'],
  ]),

  // ─── 12 · Patrones Reactivos ──────────────────────────────────────────────
  ...build(12, '12 · Patrones Reactivos', 'Eventos', [
    ['Varios objetos deben reaccionar a un cambio de estado', 'Observer'],
    ['Quiero desacoplar emisor y receptor a través de un canal', 'Pub/Sub'],
    ['Los eventos deben persistir y reproducirse', 'Event Streaming'],
  ]),
  ...build(12, '12 · Patrones Reactivos', 'Flujo', [
    ['El consumidor es más lento que el productor', 'Backpressure'],
    ['Proceso eventos en tiempo real', 'Stream Processing'],
    ['Lecturas y escrituras se modelan como eventos', 'CQRS + Event Sourcing'],
  ]),
  ...build(12, '12 · Patrones Reactivos', 'Base teórica', [
    ['Quiero que mi sistema sea responsivo, resiliente, elástico y orientado a mensajes', 'Reactive Manifesto'],
  ]),

  // ─── 13 · Inteligencia Artificial ─────────────────────────────────────────
  ...build(13, '13 · Inteligencia Artificial', 'Machine Learning', [
    ['Necesito encadenar pasos de preprocesado, entrenamiento y evaluación', 'Pipeline Pattern'],
    ['Varios modelos comparten las mismas features', 'Feature Store'],
    ['Necesito versionar y gestionar mis modelos', 'Model Registry'],
    ['El modelo aprende con datos que llegan en tiempo real', 'Online Learning'],
    ['Hago inferencia en grandes lotes programados', 'Batch Inference'],
    ['Necesito inferencia bajo demanda en tiempo real', 'Real-Time Inference'],
    ['Un humano revisa o corrige las predicciones del modelo', 'Human-in-the-Loop'],
  ]),
  ...build(13, '13 · Inteligencia Artificial', 'LLM', [
    ['El modelo necesita contexto externo antes de generar', 'RAG'],
    ['El LLM decide y ejecuta acciones de forma autónoma', 'Agent Pattern'],
    ['Varios agentes colaboran para resolver una tarea', 'Multi-Agent System'],
    ['El LLM invoca herramientas externas durante la generación', 'Tool Calling'],
    ['El resultado de un prompt alimenta el siguiente', 'Prompt Chaining'],
    ['El LLM revisa y corrige su propia salida', 'Reflection Pattern'],
    ['El contexto de conversaciones anteriores persiste', 'Memory Pattern'],
    ['Genero múltiples respuestas y elijo por votación', 'Self-Consistency'],
    ['Exploro un árbol de razonamientos antes de responder', 'Tree of Thoughts'],
    ['Razono y actúo de forma intercalada', 'ReAct'],
    ['Separo el módulo que planifica del que ejecuta', 'Planner-Executor'],
    ['Coordino múltiples modelos y herramientas', 'AI Orchestration'],
  ]),

  // ─── 14 · DevOps y CI/CD ──────────────────────────────────────────────────
  ...build(14, '14 · DevOps y CI/CD', 'Branching', [
    ['Todos integran continuamente en la rama principal', 'Trunk-Based Development'],
    ['Necesito ramas separadas por feature, release y hotfix', 'GitFlow'],
    ['Cada funcionalidad tiene su propia rama', 'Feature Branch'],
  ]),
  ...build(14, '14 · DevOps y CI/CD', 'Integración', [
    ['Cada commit dispara compilación y tests automáticos', 'Continuous Integration'],
    ['El pipeline se define y versiona en el repositorio', 'Pipeline as Code'],
    ['Quiero detectar defectos lo antes posible en el ciclo', 'Shift Left Testing'],
  ]),
  ...build(14, '14 · DevOps y CI/CD', 'Entrega', [
    ['El despliegue se aprueba manualmente antes de ejecutarse', 'Continuous Delivery'],
    ['El despliegue se ejecuta automáticamente sin intervención', 'Continuous Deployment'],
    ['Despliego de forma controlada monitorizando métricas', 'Progressive Delivery'],
  ]),
  ...build(14, '14 · DevOps y CI/CD', 'Operaciones', [
    ['Opero la infraestructura desde conversaciones en el chat', 'ChatOps'],
  ]),

  // ─── 15 · Observabilidad ──────────────────────────────────────────────────
  ...build(15, '15 · Observabilidad', 'Logging', [
    ['Necesito ver los logs de todos los servicios en un solo lugar', 'Centralized Logging'],
    ['Los logs deben ser parseables por máquinas', 'Structured Logging'],
    ['Quiero rastrear una petición a través de todos los servicios', 'Correlation ID'],
  ]),
  ...build(15, '15 · Observabilidad', 'Trazas', [
    ['Necesito ver spans de tiempo entre microservicios', 'Distributed Tracing'],
    ['Quiero un estándar abierto para trazas y métricas', 'OpenTelemetry'],
  ]),
  ...build(15, '15 · Observabilidad', 'Métricas y Salud', [
    ['Necesito centralizar todas las métricas del sistema', 'Metrics Aggregation'],
    ['Necesito un endpoint que indique si el servicio está listo', 'Health Check'],
    ['El servicio envía un latido periódico para confirmar que vive', 'Heartbeat'],
    ['Mido Rate, Errors y Duration por servicio', 'RED Method'],
    ['Mido Utilization, Saturation y Errors por recurso', 'USE Method'],
  ]),

  // ─── 16 · APIs ────────────────────────────────────────────────────────────
  ...build(16, '16 · APIs', 'REST', [
    ['Quiero saber qué tan madura es mi API REST', 'Richardson Maturity Model'],
    ['Los clientes navegan la API a través de hipermedia', 'HATEOAS'],
    ['La misma petición repetida debe producir el mismo resultado', 'Idempotency'],
    ['Los resultados son demasiado grandes para devolverlos todos', 'Pagination'],
    ['Necesito evolucionar la API sin romper clientes existentes', 'Versioning'],
    ['Un cliente está haciendo demasiadas peticiones', 'Rate Limiting'],
  ]),
  ...build(16, '16 · APIs', 'GraphQL', [
    ['Necesito unir múltiples esquemas en uno', 'Schema Stitching'],
    ['Cada servicio expone su parte del esquema', 'Federation'],
    ['Cada campo se resuelve de forma independiente', 'Resolver Pattern'],
    ['Las consultas N+1 están matando el rendimiento', 'DataLoader'],
  ]),
  ...build(16, '16 · APIs', 'gRPC', [
    ['Necesito una llamada-respuesta simple y eficiente', 'Unary'],
    ['El servidor envía un flujo continuo de mensajes', 'Streaming'],
    ['Ambos lados envían mensajes de forma simultánea', 'Bidirectional Streaming'],
  ]),

  // ─── 17 · Big Data ────────────────────────────────────────────────────────
  ...build(17, '17 · Big Data', 'Arquitectura de Datos', [
    ['Necesito batch para histórico y streaming para tiempo real a la vez', 'Lambda Architecture'],
    ['Solo necesito streaming, sin capa batch', 'Kappa Architecture'],
    ['Quiero almacenar todos los datos en crudo', 'Data Lake'],
    ['Cada dominio gestiona sus propios datos como producto', 'Data Mesh'],
    ['Necesito una capa de integración inteligente entre fuentes', 'Data Fabric'],
  ]),
  ...build(17, '17 · Big Data', 'Procesamiento', [
    ['Proceso grandes volúmenes en ventanas de tiempo', 'Batch Processing'],
    ['Proceso eventos a medida que llegan', 'Stream Processing'],
  ]),
  ...build(17, '17 · Big Data', 'Transformación', [
    ['Transformo antes de cargar en el destino', 'ETL'],
    ['Cargo en bruto y transformo en el destino', 'ELT'],
  ]),

  // ─── 18 · Domain-Driven Design (DDD) ──────────────────────────────────────
  ...build(18, '18 · Domain-Driven Design (DDD)', 'Táctico', [
    ['Necesito un objeto con identidad única e independiente de sus atributos', 'Entity'],
    ['El objeto se define solo por sus atributos, sin identidad propia', 'Value Object'],
    ['Necesito un grupo de objetos con consistencia garantizada', 'Aggregate'],
    ['Solo esta entidad puede modificar el aggregate', 'Aggregate Root'],
    ['Algo ocurrió en el dominio y debe registrarse', 'Domain Event'],
    ['Tengo una regla de negocio combinable y reutilizable', 'Specification'],
  ]),
  ...build(18, '18 · Domain-Driven Design (DDD)', 'Servicios DDD', [
    ['Accedo a aggregates como si fueran una colección', 'Repository'],
    ['La lógica no pertenece a ninguna entidad concreta', 'Domain Service'],
    ['Necesito orquestar un caso de uso completo', 'Application Service'],
    ['La creación del aggregate es demasiado compleja', 'Factory'],
  ]),
  ...build(18, '18 · Domain-Driven Design (DDD)', 'Estratégico', [
    ['El modelo solo es válido dentro de un límite definido', 'Bounded Context'],
    ['El equipo y el código deben compartir el mismo vocabulario', 'Ubiquitous Language'],
    ['Dos contextos deben comunicarse sin contaminarse', 'Anti-Corruption Layer'],
    ['Necesito mapear las relaciones entre contextos', 'Context Mapping'],
  ]),

  // ─── 19 · Anti-Patrones ───────────────────────────────────────────────────
  ...build(19, '19 · Anti-Patrones', 'Código', [
    ['Una clase lo sabe y lo hace todo', 'God Object'],
    ['El flujo de control está enredado e ilegible', 'Spaghetti Code'],
    ['Hay código obsoleto que nadie se atreve a borrar', 'Lava Flow'],
    ['Duplico código en lugar de abstraer', 'Copy-Paste Programming'],
    ['Uso la misma solución para cualquier problema', 'Golden Hammer'],
    ['Hay literales numéricos sin nombre ni explicación', 'Magic Numbers'],
    ['Los valores de configuración están escritos directamente en el código', 'Hard Coding'],
    ['Hay código que nunca se ejecuta', 'Dead Code'],
  ]),
  ...build(19, '19 · Anti-Patrones', 'Arquitectura', [
    ['Tengo microservicios pero se despliegan y fallan como un monolito', 'Distributed Monolith'],
    ['Todos los servicios acceden a la misma base de datos', 'Shared Database Anti-Pattern'],
    ['El sistema no tiene estructura ni capas reconocibles', 'Big Ball of Mud'],
    ['Estoy completamente atado a un único proveedor', 'Vendor Lock-In'],
    ['Los servicios se llaman entre sí demasiado para cada operación', 'Chatty Services'],
  ]),
  ...build(19, '19 · Anti-Patrones', 'Gestión', [
    ['El equipo analiza pero no decide ni avanza', 'Analysis Paralysis'],
    ['El alcance crece sin control ni aprobación', 'Scope Creep'],
    ['El proyecto está condenado pero nadie lo dice', 'Death March'],
    ['Optimizo antes de saber si hay un problema real', 'Premature Optimization'],
  ]),

  // ─── 21 · Más usados en la industria ──────────────────────────────────────
  ...build(20, '20 · Más usados en la industria', 'Backend', [
    ['Quiero que todas las dependencias apunten al dominio', 'Clean Architecture'],
    ['Quiero aislar el dominio de la infraestructura con puertos', 'Hexagonal Architecture'],
    ['Las lecturas y escrituras tienen modelos y requisitos distintos', 'CQRS'],
    ['Necesito transacciones distribuidas entre microservicios', 'Saga'],
    ['Accedo a datos como si fueran una colección de dominio', 'Repository'],
    ['El servicio que llamo puede fallar y debo protegerme', 'Circuit Breaker'],
    ['Necesito un punto de entrada único para todas las APIs', 'API Gateway'],
    ['Los componentes se comunican por eventos de forma asíncrona', 'Event-Driven Architecture'],
  ]),
  ...build(20, '20 · Más usados en la industria', 'Frontend', [
    ['Quiero bindear datos automáticamente a la vista', 'MVVM'],
    ['Quiero lógica reutilizable sin componentes envolventes', 'Hooks Pattern'],
    ['Construyo desde átomos hasta páginas de forma sistemática', 'Atomic Design'],
    ['Cada equipo es dueño de su propio frontend por dominio', 'Micro Frontends'],
  ]),
  ...build(20, '20 · Más usados en la industria', 'Cloud', [
    ['Necesito capacidades auxiliares junto a cada contenedor', 'Sidecar'],
    ['Necesito una red de comunicación entre servicios', 'Service Mesh'],
    ['Git es la fuente de verdad operacional', 'GitOps'],
    ['La infraestructura se declara como código versionable', 'Infrastructure as Code'],
    ['Necesito cambiar de versión de forma instantánea sin downtime', 'Blue-Green Deployment'],
  ]),
  ...build(20, '20 · Más usados en la industria', 'AI Engineering', [
    ['El modelo necesita contexto externo antes de generar', 'RAG'],
    ['Varios agentes colaboran para resolver una tarea compleja', 'Multi-Agent'],
    ['El LLM invoca herramientas externas durante la generación', 'Tool Calling'],
    ['El resultado de un prompt alimenta el siguiente', 'Prompt Chaining'],
    ['El LLM revisa y corrige su propia salida antes de responder', 'Reflection'],
  ]),
]

export const CATEGORIES = [...new Set(ALL_PATTERNS.map((p) => p.category))]

// Paleta clara tipo libro: fondos pastel suaves, texto oscuro legible
export const CATEGORY_COLORS: Record<number, { bg: string; text: string; border: string }> = {
  1:  { bg: 'bg-slate-100',   text: 'text-slate-700',   border: 'border-slate-300'   }, // Diseño
  2:  { bg: 'bg-blue-50',     text: 'text-blue-800',    border: 'border-blue-200'    }, // Arquitectura
  3:  { bg: 'bg-cyan-50',     text: 'text-cyan-800',    border: 'border-cyan-200'    }, // EIP
  4:  { bg: 'bg-teal-50',     text: 'text-teal-800',    border: 'border-teal-200'    }, // Microservicios
  5:  { bg: 'bg-stone-100',   text: 'text-stone-700',   border: 'border-stone-300'   }, // Concurrencia
  6:  { bg: 'bg-indigo-50',   text: 'text-indigo-800',  border: 'border-indigo-200'  }, // Cloud
  7:  { bg: 'bg-red-50',      text: 'text-red-800',     border: 'border-red-200'     }, // Seguridad
  8:  { bg: 'bg-amber-50',    text: 'text-amber-800',   border: 'border-amber-200'   }, // Persistencia
  9:  { bg: 'bg-emerald-50',  text: 'text-emerald-800', border: 'border-emerald-200' }, // Testing
  10: { bg: 'bg-zinc-100',    text: 'text-zinc-700',    border: 'border-zinc-300'    }, // UI/UX
  11: { bg: 'bg-violet-50',   text: 'text-violet-800',  border: 'border-violet-200'  }, // Funcional
  12: { bg: 'bg-purple-50',   text: 'text-purple-800',  border: 'border-purple-200'  }, // Reactivo
  13: { bg: 'bg-sky-50',      text: 'text-sky-800',     border: 'border-sky-200'     }, // IA
  14: { bg: 'bg-teal-50',     text: 'text-teal-700',    border: 'border-teal-200'    }, // DevOps
  15: { bg: 'bg-slate-50',    text: 'text-slate-700',   border: 'border-slate-200'   }, // Observabilidad
  16: { bg: 'bg-indigo-50',   text: 'text-indigo-700',  border: 'border-indigo-200'  }, // APIs
  17: { bg: 'bg-blue-50',     text: 'text-blue-700',    border: 'border-blue-200'    }, // Big Data
  18: { bg: 'bg-violet-50',   text: 'text-violet-700',  border: 'border-violet-200'  }, // DDD
  19: { bg: 'bg-rose-50',     text: 'text-rose-800',    border: 'border-rose-200'    }, // Anti-Patrones
  20: { bg: 'bg-teal-50',     text: 'text-teal-800',    border: 'border-teal-200'    }, // Industria
}
