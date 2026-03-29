





export const PatternsTable = [
    {
        items: [
            { label: 'Dependency Injection', desc: 'Inversion of Control для гнучкості та тестування', to: '/patterns/di' },
            { label: 'Singleton', desc: 'Гарантований єдиний екземпляр (сервіси, підключення до БД)', to: '/patterns/singleton' },
            { label: 'Factory Method', desc: 'Створення об’єктів через успадкування (вирішують підкласи)', to: '/patterns/factory' },
            { label: 'Abstract Factory', desc: 'Сімейства пов’язаних об’єктів без прив’язки до класів', to: '/patterns/abstract-factory' },
            { label: 'Observer / Pub-Sub', desc: 'Залежність "один до багатьох" (Event-driven системи)', to: '/patterns/observer' },
            { label: 'Decorator', desc: 'Динамічне додавання поведінки без створення підкласів', to: '/patterns/decorator' },
            { label: 'Adapter', desc: 'Обгортка для сумісності несумісних інтерфейсів', to: '/patterns/adapter' },
            { label: 'Builder', desc: 'Покрокова побудова складних об’єктів', to: '/patterns/builder' },
        ]
    },
    {
        items: [
            { label: 'Repository / Unit of Work', desc: 'Абстракція над збереженням даних (TypeORM/Prisma)', to: '/patterns/repository' },
            { label: 'Strategy', desc: 'Взаємозамінні алгоритми, що обираються в рантаймі', to: '/patterns/strategy' },
            { label: 'Facade', desc: 'Проста точка входу до складної масивної підсистеми', to: '/patterns/facade' },
            { label: 'Proxy', desc: 'Замінник для контролю доступу, кешування або лінивого завантаження', to: '/patterns/proxy' },
            { label: 'Chain of Responsibility', desc: 'Передача запиту по ланцюжку потенційних обробників', to: '/patterns/chain' },
            { label: 'Command', desc: 'Інкапсуляція запиту в об’єкт (черги, скасування операцій)', to: '/patterns/command' },
            { label: 'State', desc: 'Зміна поведінки при зміні внутрішнього стану (FSM)', to: '/patterns/state' },
            { label: 'Specification', desc: 'Інкапсуляція бізнес-правил у перевикористовувані модулі', to: '/patterns/specification' },
            { label: 'Template Method', desc: 'Каркас алгоритму, кроки якого визначаються в підкласах', to: '/patterns/template' },
        ]
    },
    {
        items: [
            { label: 'Composite', desc: 'Деревоподібні структури: робота з групою об’єктів як з одним', to: '/patterns/composite' },
            { label: 'Bridge', desc: 'Розділення абстракції та реалізації (подвійна ієрархія)', to: '/patterns/bridge' },
            { label: 'Iterator', desc: 'Обхід колекцій без розкриття їхньої внутрішньої структури', to: '/patterns/iterator' },
            { label: 'Visitor', desc: 'Додавання нових операцій до об’єктів без їх зміни', to: '/patterns/visitor' },
            { label: 'Mediator', desc: 'Зменшення прямих зв’язків між об’єктами, що взаємодіють', to: '/patterns/mediator' },
            { label: 'Memento', desc: 'Фіксація та відновлення внутрішнього стану об’єкта', to: '/patterns/memento' },
            { label: 'Flyweight', desc: 'Поділ стану для підтримки величезної кількості дрібних об’єктів', to: '/patterns/flyweight' },
            { label: 'Prototype', desc: 'Клонування існуючих об’єктів для економії ресурсів', to: '/patterns/prototype' },
        ]
    }
];

export const TsToolsTable = [
    {
        items: [
            { label: 'Primitive vs Object', desc: 'Базові типи: string, number, boolean, symbol, bigint', to: '/ts/primitives' },
            { label: 'Interfaces vs Types', desc: 'Різниця: Declaration Merging проти Union/Intersection', to: '/ts/inter-vs-type' },
            { label: 'Immutability', desc: 'Readonly (масиви та об’єкти) та Tuples', to: '/ts/tuples' },
            { label: 'Enums vs Const Assertions', desc: 'Чому "as const" часто краще за Enum', to: '/ts/const-assertions' },
            { label: 'Type Narrowing', desc: 'Звуження типів: is, in, typeof, instanceof', to: '/ts/narrowing' },
        ]
    },
    {
        items: [
            { label: 'Top & Bottom Types', desc: 'Any vs Unknown vs Never: коли та що використовувати', to: '/ts/top-bottom' },
            { label: 'Generics 101', desc: 'Обмеження (extends) та значення за замовчуванням', to: '/ts/generics' },
            { label: 'Discriminated Unions', desc: 'Паттерн для обробки складних станів та відповідей API', to: '/ts/discriminated' },
            {
                label: 'Utility Types',
                desc: 'Partial, Required, Readonly, Record, Pick, Omit, Exclude, Extract, NonNullable, Parameters, ReturnType, InstanceType, Awaited',
                to: '/ts/utilities'
            },
            { label: 'Indexed Access & Keyof', desc: 'Доступ за ключем T[K] та оператор keyof', to: '/ts/indexed' },
            { label: 'TSConfig Mastery', desc: 'Project References, moduleResolution, target vs lib', to: '/ts/tsconfig' },
            { label: 'Declaration Files (.d.ts)', desc: 'Типізація JS бібліотек та глобальні модулі', to: '/ts/declaration' },
        ]
    },
    {
        items: [
            { label: 'Conditional Types', desc: 'Логіка розгалуження в типах: T extends U ? X : Y', to: '/ts/conditional' },
            { label: 'The "infer" Keyword', desc: 'Розпакування типів (Promises, масиви, функції)', to: '/ts/infer' },
            { label: 'Mapped & Template Literals', desc: 'Трансформація ключів та строкова магія', to: '/ts/mapped' },
            { label: 'Recursive & JSON Types', desc: 'Робота з глибокою вкладеністю та деревами', to: '/ts/recursive' },
            { label: 'Branded Types', desc: 'Номінативна типізація (UserId != PostId)', to: '/ts/branding' },
            { label: 'Type-Level Testing', desc: 'Тестування типів (tsd, expect-type)', to: '/ts/type-testing' },
            { label: 'TS Compiler API', desc: 'Як TS бачить ваш код та як писати трансформери', to: '/ts/compiler-api' },
        ]
    }
];

export const ArchitectureTable = [
    {
        items: [
            { label: 'Encapsulation', desc: 'Access control & state safety (private/# fields)', to: '/oop/encap' },
            { label: 'Inheritance', desc: 'Reuse code via hierarchy (extends/super)', to: '/oop/inherit' },
            { label: 'Abstraction', desc: 'Hiding complexity via Interfaces & Abstract classes', to: '/oop/abstract' },
            { label: 'Polymorphism', desc: 'One interface, many forms (Method overriding)', to: '/oop/poly' },
            { label: 'Composition', desc: 'Building complex logic from simple parts (is-a vs has-a)', to: '/oop/composition' },
        ]
    },
    {
        items: [
            { label: 'SRP', desc: 'Single Responsibility (One reason to change)', to: '/solid/srp' },
            { label: 'OCP', desc: 'Open/Closed (Open for extension, closed for modification)', to: '/solid/ocp' },
            { label: 'LSP', desc: 'Liskov Substitution (Subtypes must be replaceable)', to: '/solid/lsp' },
            { label: 'ISP', desc: 'Interface Segregation (Keep interfaces focused)', to: '/solid/isp' },
            { label: 'DIP', desc: 'Dependency Inversion (Depend on abstractions, not concretions)', to: '/solid/dip' },
        ]
    },
    {
        items: [
            { label: 'Hexagonal / Onion', desc: 'Isolating Domain logic from DB, API & Frameworks', to: '/arch/hexagonal' },
            { label: 'Bounded Contexts', desc: 'Splitting complex domains into logical units', to: '/arch/ddd-contexts' },
            { label: 'Aggregates & Entities', desc: 'The heart of DDD consistency boundaries', to: '/arch/ddd-models' },
            { label: 'Vertical Slices', desc: 'Organizing by features instead of technical layers', to: '/arch/vertical' },
        ]
    },
    {
        items: [
            { label: 'Coupling & Cohesion', desc: 'The real measure of how "clean" your code is', to: '/arch/coupling' },
            { label: 'Separation of Concerns', desc: 'Logical partitioning of system responsibilities', to: '/arch/soc' },
            { label: 'GRASP Patterns', desc: 'Expert, Creator, Low Coupling (The logic behind SOLID)', to: '/arch/grasp' },
        ]
    }
]

export const DeclarativeTable = [
    {

        items: [
            { label: 'Declarative vs Imperative', desc: 'Thinking in "What" not "How" (Map/Filter/Reduce vs Loops)', to: '/fp/base-mental' },
            { label: 'Immutability', desc: 'Constants, Object.freeze, and avoiding Side Effects', to: '/fp/immutability' },
            { label: 'Pure Functions', desc: 'Predictability, Idempotency & Determinism', to: '/fp/pure-functions' },
            { label: 'First-Class Functions', desc: 'Passing & returning functions as values', to: '/fp/first-class' },
        ]
    },
    {

        items: [
            { label: 'HOF (Higher-Order Functions)', desc: 'Closures, Memoization, and Function Factories', to: '/fp/hof' },
            { label: 'Currying & Partial Application', desc: 'Breaking functions down for reusability (f(a)(b))', to: '/fp/currying' },
            { label: 'Composition & Pipe', desc: 'Building logic chains: flow(f, g, h) or compose(h, g, f)', to: '/fp/composition' },
            { label: 'Point-Free Style', desc: 'Writing cleaner code by omitting data arguments', to: '/fp/point-free' },
        ]
    },
    {

        items: [
            { label: 'Algebraic Data Types (ADT)', desc: 'Modeling domains via Sum/Product types & Tagged Unions', to: '/fp/adt' },
            { label: 'Functors & Monads', desc: 'Containers for values (Option, Either, Task) & FlatMap/Chain', to: '/fp/monads' },
            { label: 'Lenses & Optics', desc: 'Declarative, immutable deep updates in nested structures', to: '/fp/lenses' },
            { label: 'Referential Transparency', desc: 'The mathematical foundation of refactoring and testing', to: '/fp/ref-transparency' },
            { label: 'Tail Call Optimization (TCO)', desc: 'Handling deep recursion without stack overflow', to: '/fp/recursion' },
        ]
    }
]
// Done
export const NestJSTable = [
    {

        items: [
            { label: 'Controllers & Routing', desc: 'Обробка запитів: @Get, @Post, @Body, @Param та статус-коди', to: '/nest/controllers' },
            { label: 'Providers & Services', desc: 'Інверсія залежностей (DI) та написання бізнес-логіки', to: '/nest/services' },
            { label: 'Modules Basics', desc: 'Структура додатка: Imports, Exports та створення Feature-модулів', to: '/nest/modules-base' },
            { label: 'Pipes & Validation', desc: 'Валідація вхідних даних через class-validator та трансформація типів', to: '/nest/pipes' },
            { label: 'Swagger (OpenAPI)', desc: 'Автодокументація API: як зробити так, щоб фронтенд тебе не питав про типи', to: '/nest/swagger' },
        ]
    },
    {

        items: [
            { label: 'Guards & Auth', desc: 'JWT стратегії, сесії та авторизація через CanActivate', to: '/nest/guards' },
            { label: 'Interceptors', desc: 'Маніпуляція потоками RxJS: кешування, логування та мапінг відповідей', to: '/nest/interceptors' },
            { label: 'Exception Filters', desc: 'Глобальна обробка помилок та стандартизація API-відповідей', to: '/nest/filters' },
            { label: 'Middleware', desc: 'Робота з сирими запитами (Express/Fastify) та сторонніми лібами', to: '/nest/middleware' },
            { label: 'Task Scheduling', desc: 'Автоматизація: Cron-задачі, таймаути та інтервали (@nestjs/schedule)', to: '/nest/tasks' },
            { label: 'WebSockets (Gateways)', desc: 'Real-time комунікація, кімнати та обробка подій', to: '/nest/ws' },
        ]
    },
    {

        items: [
            { label: 'Microservices Mastery', desc: 'Транспорти: Kafka, gRPC, RabbitMQ. Побудова мережі сервісів', to: '/nest/micro' },
            { label: 'CQRS & Event Sourcing', desc: 'Розділення Command/Query та побудова Event-driven систем', to: '/nest/cqrs' },
            { label: 'DI Deep Dive: Scopes', desc: 'Request/Transient scopes, Circular deps (forwardRef) та ModuleRef', to: '/nest/di' },
            { label: 'Dynamic Modules', desc: 'Створення конфігурованих модулів (forRoot/register) для бібліотек', to: '/nest/dynamic-modules' },
            { label: 'GraphQL Deep Dive', desc: 'Resolvers, Dataloaders (N+1 problem), Subscriptions та Schema-first', to: '/nest/graphql' },
            { label: 'Lifecycle & Shutdown', desc: 'Graceful shutdown, Cleanup logic та складні хуки ініціалізації', to: '/nest/lifecycle' },
            { label: 'Custom Decorators & Metadata', desc: 'Мета-програмування через Reflector та власні декоратори', to: '/nest/decorators' },
        ]
    }
];
// Done
export const SeniorTable = [
    {
        items: [
            { label: 'Isolation & Anomalies', desc: 'Dirty Reads, Write Skew, Lost Updates mastery', to: '/senior/db-anomalies' },
            { label: 'Index Structures', desc: 'B-Tree, LSM-Tree (NoSQL), GIN, BRIN, Bloom Filters', to: '/senior/index-deep' },
            { label: 'MVCC & Locking', desc: 'Row-level locking, Optimistic vs Pessimistic concurrency', to: '/senior/mvcc' },
            { label: 'Query Optimization', desc: 'EXPLAIN ANALYZE, Cost-based optimizer, Statistics', to: '/senior/query-planner' },
            { label: 'Reliability: WAL & Buffer Pool', desc: 'Write-Ahead Log, Redo/Undo logs, Checkpoints', to: '/senior/wal' },
            { label: 'Scaling: Sharding & Topology', desc: 'Consistent Hashing, Resharding, Partition Pruning', to: '/senior/sharding' },
        ]
    },
    {
        items: [
            { label: 'Libuv & Event Loop Phases', desc: 'Poll, Check, Close, Thread Pool internals', to: '/senior/libuv' },
            { label: 'V8 Engine Deep Dive', desc: 'Ignition, Turbofan, Garbage Collection (Orinoco)', to: '/senior/v8-internals' },
            { label: 'Memory & Profiling', desc: 'Heap Snapshots, Allocation Tracking, Leak detection', to: '/senior/memory' },
            { label: 'Streams & Backpressure', desc: 'Data flow control: Writable, Readable, Transform', to: '/senior/streams' },
            { label: 'Multi-threading', desc: 'Worker Threads, Atomics, SharedArrayBuffer', to: '/senior/workers' },
            { label: 'C++ Addons & N-API', desc: 'Bridging Node.js with high-performance native code', to: '/senior/cpp-addons' },
        ]
    },
    {
        items: [
            { label: 'System Design Fundamentals', desc: 'CAP, PACELC, Fallacies of Distributed Computing', to: '/senior/cap' },
            { label: 'Consensus Protocols', desc: 'Raft, Paxos, 2PC (Two-Phase Commit)', to: '/senior/consensus' },
            { label: 'Message Brokers: Kafka', desc: 'Consumer Groups, ISR, Idempotent Producers, ZK vs KRaft', to: '/senior/kafka' },
            { label: 'Data Consistency Patterns', desc: 'Saga (Orchestration/Choreography), Event Sourcing, CQRS', to: '/senior/patterns' },
            { label: 'Caching Strategies', desc: 'Write-through, Write-back, Eviction (LRU/LFU), Thundering Herd', to: '/senior/caching' },
        ]
    },
    {
        items: [
            { label: 'OpenTelemetry (OTel)', desc: 'Distributed Tracing, Span context, Metrics collection', to: '/senior/otel' },
            { label: 'Production Profiling', desc: 'Flamegraphs, eBPF, Continuous Profiling (Parca/Pyroscope)', to: '/senior/profiling' },
            { label: 'Advanced Auth & Identity', desc: 'OAuth2 Grant types, OIDC, PKCE, Token Rotation', to: '/senior/auth-deep' },
            { label: 'API Security & Protection', desc: 'Rate Limiting (Leaky Bucket), WAF, DDoS mitigation', to: '/senior/api-sec' },
        ]
    }
]

// Done
export const EngineeringTable = [
    {
        items: [
            { label: 'DRY / KISS / YAGNI', desc: 'Принципи чистого коду: як не писати "макарони"', to: '/principles/base' },
            { label: 'Event Loop phases', desc: 'Фундамент JS: як працює асинхронність насправді', to: '/js/event-loop' },
            { label: 'Static Analysis', desc: 'ESLint, Prettier: як автоматично тримати код у порядку', to: '/quality/lint' },
            { label: 'Unit Testing', desc: 'Базові тести: Jest та прості моки функцій', to: '/test/unit' },
        ]
    },
    {
        items: [
            { label: 'Docker Fundamentals', desc: 'Dockerfile, шари, мережі та docker-compose', to: '/ops/docker-base' },
            { label: 'GitHub Actions', desc: 'Побудова CI/CD пайплайнів для автодеплою', to: '/ops/pipeline' },
            { label: 'Environment Strategy', desc: 'Керування .env, секретами та стейджами', to: '/ops/configs' },
            { label: 'Integration & E2E', desc: 'Складні тести: Supertest, бази даних, Playwright', to: '/test/e2e' },
        ]
    },
    {
        items: [
            { label: 'V8 Internals & GC', desc: 'Memory Management: як не "зжерти" всю пам’ять сервера', to: '/js/memory' },
            { label: 'Streams & Backpressure', desc: 'Обробка великих даних без падіння процесу', to: '/js/streams' },
            { label: 'Load Testing', desc: 'k6, Artillery: де межа міцності твоєї системи', to: '/test/load' },
            { label: 'Engineering Strategy', desc: 'Technical Debt, Code Review та архітектурна культура', to: '/principles/strategy' },
        ]
    },
];

export const DevTable = [
    {
        items: [
            { label: 'Home', desc: "Go Home", to: '/' },
            { label: 'List', desc: "Go List", to: '/list' },
            { label: 'Settings', desc: "Go Settings", to: '/settings' }
        ]
    }
]

