/**
 * Authentic sample data derived from lescastcodeurs.com/_posts, _team,
 * and lcc-explorer capabilities. Generated prose avoids em-dashes and
 * decorative labels; episode titles remain verbatim.
 */

export const PODCAST_META = {
  title: 'Les Cast Codeurs',
  tagline: 'Le podcast en français de, par et pour les développeurs.',
  rssUrl: 'https://lescastcodeurs.com/podcast-rss',
  youtubeUrl: 'https://www.youtube.com/@lescastcodeurs',
  itunesUrl: 'https://itunes.apple.com/WebObjects/MZStore.woa/wa/viewPodcast?id=312239675',
  patreonUrl: 'https://www.patreon.com/LesCastCodeurs',
  blueskyUrl: 'https://bsky.app/profile/lescastcodeurs.com',
  twitterUrl: 'https://twitter.com/lescastcodeurs',
  groupsUrl: 'https://groups.google.com/group/lescastcodeurs',
  email: 'mailto:commentaire@lescastcodeurs.com',
  stats: {
    episodes: 346,
    hours: 438,
    span: '2009 à 2026'
  }
};

export const EPISODES = [
  {
    number: 346,
    title: 'LCC 346 - Un lapin râle contre Rust',
    shortTitle: 'Un lapin râle contre Rust',
    date: '15/12/2026',
    recorded: '11 décembre 2026',
    duration: '1 h 15 min',
    durationSec: 4500,
    hosts: ['Emmanuel Bernard', 'Arnaud Héritier', 'Katia Aresti'],
    youtube: 'q9iCozDoe1g',
    mp3: 'https://traffic.libsyn.com/lescastcodeurs/LesCastCodeurs-Episode-346.mp3',
    summary:
      "Grosse fournée : Quarkus 4.0 (Java 21, Vert.x 5, Jackson 3), Spring Boot 4.2, Stream-Source pour les virtual threads et l'état de Java en prod selon Datadog. Les agents de code passent au niveau objectif avec Claude Ship et Symphony, pendant que Daniel Stenberg démonte les réécritures de curl en Rust. Mais aussi la crypto post-quantique, Java4Shell, PostgreSQL 19 et même le retour du Nabaztag.",
    topics: ['Quarkus 4.0', 'Spring Boot 4.2', 'Virtual Threads', 'Rust', 'PostgreSQL 19', 'IA'],
    chapters: [
      { startSec: 0, title: 'Introduction et programme de la fournée', section: 'Intro' },
      { startSec: 215, title: 'Datadog State of Java 2026 : Java 21 passe devant Java 17', section: 'Langages' },
      { startSec: 590, title: 'Kotlin 2.5.0 et crash du cache AOT sur Docker multi-arch', section: 'Langages' },
      { startSec: 940, title: 'Quarkus 4.0 et Spring Boot 4.2 passent à la vitesse supérieure', section: 'Librairies' },
      { startSec: 1510, title: 'LangChain4j 1.24.0 et reranking RAG avec decision models', section: 'Librairies' },
      { startSec: 1930, title: 'Stream-Source : streaming taillé pour les virtual threads', section: 'Librairies' },
      { startSec: 2410, title: 'PostgreSQL 19, Olala mini et Infinispan meets Mastra', section: 'Data et IA' },
      { startSec: 2890, title: 'Claude Ship, OpenAI Symphony et le retour du Nabaztag', section: 'Outillage' },
      { startSec: 3420, title: 'Java4Shell (CVE-2026-114938) et crypto post-quantique', section: 'Sécurité' },
      { startSec: 3910, title: 'Daniel Stenberg face aux réécritures de curl en Rust par IA', section: 'Société' }
    ],
    showNotes: [
      {
        category: 'Langages',
        items: [
          {
            title: 'Datadog State of Java 2026 : Java 21 passe devant Java 17',
            links: [{ label: 'datadoghq.com/state-of-java', url: 'https://www.datadoghq.com/state-of-java/' }]
          },
          {
            title: 'Kotlin 2.5.0 : Kotlin/Wasm stable',
            links: [{ label: 'kotlinlang.org/docs/whatsnew25.html', url: 'https://kotlinlang.org/docs/whatsnew25.html' }]
          },
          {
            title: 'Un cache AOT de la JVM qui fait crasher les images Docker multi-arch',
            links: [{ label: 'foojay.io/today/aot-cache-sigill', url: 'https://foojay.io/today/aot-cache-sigill/' }]
          }
        ]
      },
      {
        category: 'Librairies',
        items: [
          {
            title: 'Spring Boot 4.2 est sorti',
            links: [{ label: 'Notes de version Spring Boot 4.2', url: 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.2-Release-Notes' }]
          },
          {
            title: 'Quarkus 4.0 est sorti : Java 21, Vert.x 5 et Jackson 3',
            links: [{ label: 'quarkus.io/blog/quarkus-4-0-released', url: 'https://quarkus.io/blog/quarkus-4-0-released/' }]
          },
          {
            title: 'LangChain4j 1.24.0 : les decision models arrivent dans les patterns agentiques',
            links: [{ label: 'Release 1.24.0', url: 'https://github.com/langchain4j/langchain4j/releases/tag/1.24.0' }]
          },
          {
            title: 'Reranker les résultats d’un RAG avec Gemini Decision 1 et LangChain4j',
            links: [{ label: 'glaforge.dev', url: 'https://glaforge.dev/posts/2026/11/30/reranking-rag-results-with-gemini-decision-1-and-langchain4j/' }]
          },
          {
            title: 'Stream-Source : du streaming de données taillé pour les virtual threads chez Spring',
            links: [{ label: 'spring.io/blog', url: 'https://spring.io/blog/2026/12/01/stream-source-announcement' }]
          }
        ]
      },
      {
        category: 'Infrastructure',
        items: [
          {
            title: 'Ubuntu lent à corriger les failles critiques du noyau Linux',
            links: [{ label: 'openwall.com', url: 'https://www.openwall.com/lists/oss-security/2026/11/25/9' }]
          },
          {
            title: 'SBX aka Docker Sandboxes',
            links: [{ label: 'jtama.github.io', url: 'https://jtama.github.io/posts/docker-sbx-laissez-l-agent-tout-casser-mais-chez-lui' }]
          }
        ]
      },
      {
        category: 'Data et Intelligence Artificielle',
        items: [
          {
            title: 'Java à l’ère de l’IA',
            links: [{ label: 'philippart-s.github.io', url: 'https://philippart-s.github.io/blog/2026-07-21-java-and-ai-part1' }]
          },
          {
            title: 'PostgreSQL 19 : plan advice, REPACK CONCURRENTLY et read-your-writes',
            links: [{ label: 'postgresql.org', url: 'https://www.postgresql.org/about/news/postgresql-19-released-3449' }]
          },
          {
            title: 'Olala mini, le petit modèle d’OVH',
            links: [{ label: 'corporate.ovhcloud.com', url: 'https://corporate.ovhcloud.com/fr/newsroom/news/ovh-olala-mini' }]
          },
          {
            title: 'Infinispan meets Mastra',
            links: [{ label: 'infinispan.org', url: 'https://infinispan.org/blog/2026/12/01/infinispan-mastra-integration' }]
          }
        ]
      },
      {
        category: 'Outillage',
        items: [
          {
            title: 'Les priorités de JetBrains, entre impact et focus IA avec la suite Air',
            links: [{ label: 'blog.jetbrains.com', url: 'https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities' }]
          },
          {
            title: 'L’extension officielle de MCP pour exposer des skills automatiquement',
            links: [{ label: 'sfeir.dev', url: 'https://www.sfeir.dev/ia/mcp-distribuer-agent-skills-sep-2640' }]
          },
          {
            title: 'Ressortez les Nabaztag et Karotz du placard',
            links: [{ label: 'minimachines.net', url: 'https://www.minimachines.net/actu/nabaztag-naboot-terrier-143602' }]
          },
          {
            title: 'OpenAI Symphony et Anthropic Claude Ship : piloter les agents de code par objectifs',
            links: [{ label: 'techcrunch.com', url: 'https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes' }]
          }
        ]
      },
      {
        category: 'Architecture',
        items: [
          {
            title: 'Résilience : le mode dégradé est une décision produit',
            links: [{ label: 'blog.ippon.fr', url: 'https://blog.ippon.fr/2026/11/13/resilience-fail-safe-question-produit' }]
          },
          {
            title: 'Un failover qui ne sert jamais ne marchera pas le jour J',
            links: [{ label: 'bencane.com', url: 'https://bencane.com/posts/2026-11-25-failover-often' }]
          }
        ]
      },
      {
        category: 'Sécurité',
        items: [
          {
            title: 'Java4Shell : Remote Code Execution in OpenJDK (CVE-2026-114938)',
            links: [{ label: 'securitylabs.datadoghq.com', url: 'https://securitylabs.datadoghq.com/articles/java4shell-remote-code-execution-in-openjdk-cve-2026-114938' }]
          },
          {
            title: 'Déclaration conjointe sur les capacités cryptographiques et de cybersécurité',
            links: [{ label: 'cisa.gov', url: 'https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities' }]
          }
        ]
      },
      {
        category: 'Loi, société et organisation',
        items: [
          {
            title: 'Daniel Stenberg face aux réécritures de curl en Rust générées par IA',
            links: [{ label: 'daniel.haxx.se', url: 'https://daniel.haxx.se/blog/2026/11/17/actual-curl-rewrites-in-rust/' }]
          },
          {
            title: 'AI fatigue, workslop et tokenmaxxing : quand la productivité des uns devient la charge des autres',
            links: [{ label: 'tferdinand.net', url: 'https://tferdinand.net/ai-fatigue-workslop-tokenmaxxing' }]
          }
        ]
      }
    ]
  },
  {
    number: 345,
    title: 'LCC 345 - Rust in peace, Java ressuscite',
    shortTitle: 'Rust in peace, Java ressuscite',
    date: '17/11/2026',
    recorded: '13 novembre 2026',
    duration: '1 h 08 min',
    durationSec: 4080,
    hosts: ['Emmanuel Bernard', 'Guillaume Laforge'],
    youtube: 'a5M62DyWImM',
    mp3: 'https://traffic.libsyn.com/lescastcodeurs/LesCastCodeurs-Episode-345.mp3',
    summary:
      "Réécrire en Java plutôt qu'en Rust, ça tient la route ? Notre controverse du jour part d'un benchmark pour en débattre. Au programme : les value classes de JDK 28 et ce qu'elles cassent, la Structured Concurrency enfin finalisée, TypeScript porté en Rust, DuckDB 2.0 en client-serveur et Mistral Large 4 à 1000 milliards de paramètres.",
    topics: ['JDK 28', 'Java vs Rust', 'Structured Concurrency', 'Mistral Large 4', 'MCP'],
    chapters: [
      { startSec: 0, title: 'Introduction et duel Java contre Rust', section: 'Intro' },
      { startSec: 310, title: 'JDK 28 : JEP 401 value classes et impacts pour les mainteneurs', section: 'Langages' },
      { startSec: 840, title: 'Structured Concurrency finalisée (JEP 543) et cache AOT (JEP 544)', section: 'Langages' },
      { startSec: 1380, title: 'Controverse : réécrire en Java plutôt qu’en Rust', section: 'Langages' },
      { startSec: 2050, title: 'TornadoVM 8.0, TeaVM et CheerpJ 5 dans le navigateur', section: 'Web' },
      { startSec: 2760, title: 'Agent Client Protocol, modèles System One et Mistral Large 4', section: 'Data et IA' },
      { startSec: 3490, title: 'Fin des secondes intercalaires en mai 2027', section: 'Infra' }
    ],
    showNotes: [
      {
        category: 'Langages',
        items: [
          {
            title: 'JDK 28 et JEP 401 : ce que les value classes de Valhalla cassent pour les mainteneurs',
            links: [
              { label: 'inside.java', url: 'https://inside.java/2026/10/27/quality-heads-up/' },
              { label: 'JEP 401', url: 'https://openjdk.org/jeps/401' }
            ]
          },
          {
            title: 'JDK 28 : Structured Concurrency finalisée (JEP 543) et compilation AOT dans le cache HotSpot (JEP 544)',
            links: [
              { label: 'JEP 543', url: 'https://openjdk.org/jeps/543' },
              { label: 'JEP 544', url: 'https://openjdk.org/jeps/544' }
            ]
          },
          {
            title: 'Controverse du jour : réécrire en Java plutôt qu’en Rust',
            links: [{ label: 'foojay.io', url: 'https://foojay.io/today/rewrite-everything-in-java-not-rust/' }]
          },
          {
            title: 'TornadoVM 8.0 : TC, un compilateur pur Java qui remplace Graal et JVMCI',
            links: [{ label: 'tornadovm.org', url: 'https://www.tornadovm.org/blogs/tornadovm-8-0-0-tc-tornadovm-compiler' }]
          }
        ]
      },
      {
        category: 'Librairies et Web',
        items: [
          {
            title: 'Quarkus Almanac pour comparer les changements entre deux versions',
            links: [{ label: 'quarkus.io/blog/quarkus-almanac', url: 'https://quarkus.io/blog/quarkus-almanac/' }]
          },
          {
            title: 'TypeScript porté en Rust avec tsrs et TypeScript 7.1 beta',
            links: [
              { label: 'blog.cloudflare.com', url: 'https://blog.cloudflare.com/typescript-rust-port/' },
              { label: 'devblogs.microsoft.com', url: 'https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-beta/' }
            ]
          },
          {
            title: 'Java dans le navigateur avec TeaVM et CheerpJ 5',
            links: [
              { label: 'TeaVM', url: 'https://foojay.io/today/java-in-the-browser-with-teavm/' },
              { label: 'CheerpJ 5', url: 'https://foojay.io/today/cheerpj-5-java-21-25-in-the-browser/' }
            ]
          }
        ]
      },
      {
        category: 'Data et Intelligence Artificielle',
        items: [
          {
            title: 'Agent Client Protocol (ACP) pour relier tout agent à tout IDE',
            links: [{ label: 'k33g.org', url: 'https://k33g.org/p/20261031-acp-from-scratch' }]
          },
          {
            title: 'Mistral Large 4 « Le Chonk » : poids ouverts à 1000 milliards de paramètres',
            links: [{ label: 'mistral.ai', url: 'https://mistral.ai/news/mistral-large-4-oss/' }]
          },
          {
            title: 'Annonce de DuckDB 2.0 en mode client-serveur',
            links: [{ label: 'duckdb.org', url: 'https://duckdb.org/2026/10/21/announcing-duckdb-200' }]
          }
        ]
      },
      {
        category: 'Sécurité et Infrastructure',
        items: [
          {
            title: 'Le compromis de la clé eMudhra et son impact sur les JVM',
            links: [{ label: 'glaforge.dev', url: 'https://glaforge.dev/posts/2026/10/21/the-emudhra-ca-compromise-why-your-jvm-is-vulnerable-and-how-to-fix-it/' }]
          },
          {
            title: 'Fin des secondes intercalaires : l’UTC devient continu à partir de mai 2027',
            links: [{ label: 'euronews.com', url: 'https://www.euronews.com/next/2026/10/16/global-timekeeping-rules-change-leap-second-scrapped-from-2027' }]
          }
        ]
      }
    ]
  },
  {
    number: 344,
    title: 'LCC 344 - Feature flags - 2^n raisons de ne pas dormir la nuit',
    shortTitle: 'Feature flags - 2^n raisons de ne pas dormir la nuit',
    date: '20/10/2026',
    recorded: '13 octobre 2026',
    duration: '1 h 01 min',
    durationSec: 3660,
    hosts: ['Emmanuel Bernard', 'Guillaume Laforge', 'Arnaud Héritier', 'Katia Aresti', 'Antonio Goncalves'],
    youtube: '9nHvt7nX3bU',
    mp3: 'https://traffic.libsyn.com/lescastcodeurs/LesCastCodeurs-Episode-344.mp3',
    summary:
      "Les feature flags sont pratiques jusqu'à ce que 2^n combinaisons vous réveillent à 3 h du matin. On discute dette technique et résilience cloud, fin de la gratuité d'Oracle JDK 21, Quarkus 4 Beta, Hibernate ORM 8, Spring AI 2.1 et la guerre des prix entre modèles de code.",
    topics: ['Feature flags', 'Oracle JDK 21', 'Hibernate ORM 8', 'Spring AI', 'OpenTelemetry'],
    chapters: [
      { startSec: 0, title: 'Ouverture en direct et dette des feature flags', section: 'Intro' },
      { startSec: 420, title: 'Oracle JDK 21 : compte à rebours de la fin des mises à jour gratuites', section: 'Langages' },
      { startSec: 980, title: 'Quarkus 4.0 Beta1, Quarkus Desktop et Hibernate ORM 8.0', section: 'Librairies' },
      { startSec: 1620, title: 'Spring AI 2.1 et Spring Boot 4.2.0-M2', section: 'Librairies' },
      { startSec: 2290, title: 'OpenTelemetry partout et Docker Sandbox Kit à la CNCF', section: 'Infra' },
      { startSec: 2940, title: 'Angular 22.2, Safari 27 et SvelteKit 3 RC', section: 'Web' }
    ],
    showNotes: [
      {
        category: 'Langages',
        items: [
          {
            title: 'Go concurrency distilled : ressource de référence sur la concurrence',
            links: [{ label: 'antonz.org', url: 'https://antonz.org/go-concurrency-distilled' }]
          },
          {
            title: 'Java 21 : compte à rebours avant la fin des mises à jour gratuites d’Oracle JDK',
            links: [{ label: 'foojay.io', url: 'https://foojay.io/today/the-java-21-doomsday-clock-countdown' }]
          }
        ]
      },
      {
        category: 'Librairies',
        items: [
          {
            title: 'Zazr, un fork moderne de Vavr avec records, pattern matching et virtual threads',
            links: [{ label: 'zazr.dev', url: 'https://zazr.dev/blog/meet-zazr' }]
          },
          {
            title: 'Quarkus 4.0 Beta1, Quarkus 3.40 LTS et Quarkus Desktop en natif GraalVM',
            links: [
              { label: 'Quarkus 4 Beta1', url: 'https://quarkus.io/blog/quarkus-4-0-0-beta1-released' },
              { label: 'Quarkus Desktop', url: 'https://quarkus.io/blog/quarkus-desktop' }
            ]
          },
          {
            title: 'Hibernate ORM 8.0 sur la voie de Jakarta Persistence 4.0',
            links: [{ label: 'in.relation.to', url: 'https://in.relation.to/2026/10/01/orm-80-beta3' }]
          },
          {
            title: 'Spring AI 2.1.0-M1 et Spring Boot 4.2.0-M2',
            links: [{ label: 'spring.io/blog', url: 'https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now' }]
          }
        ]
      },
      {
        category: 'Infrastructure et Architecture',
        items: [
          {
            title: 'OpenTelemetry partout : retour d’Atlassian à grande échelle',
            links: [{ label: 'cncf.io', url: 'https://www.cncf.io/blog/2026/09/17/opentelemetry-everywhere-migrating-a-metrics-platform-at-scale' }]
          },
          {
            title: 'Haute disponibilité n’est pas résilience dans le cloud',
            links: [{ label: 'infoq.com', url: 'https://www.infoq.com/articles/high-availability-not-resilience-cloud/' }]
          }
        ]
      },
      {
        category: 'Web et IA',
        items: [
          {
            title: 'Angular 22.2, Safari 27.0 et SvelteKit 3 release candidate',
            links: [
              { label: 'Angular 22.2', url: 'https://blog.ninja-squad.com/2026/09/23/what-is-new-angular-22.2' },
              { label: 'Safari 27', url: 'https://webkit.org/blog/18325/webkit-features-for-safari-27-0/' }
            ]
          },
          {
            title: 'Une revue de Jev, modèle « System One »',
            links: [{ label: 'flaviocopes.com/jev', url: 'https://flaviocopes.com/jev/' }]
          }
        ]
      }
    ]
  },
  {
    number: 343,
    title: 'LCC 343 - Trois IA, une seule prise électrique',
    shortTitle: 'Trois IA, une seule prise électrique',
    date: '14/09/2026',
    recorded: '11 septembre 2026',
    duration: '1 h 12 min',
    durationSec: 4320,
    hosts: ['Emmanuel Bernard', 'Guillaume Laforge', 'Arnaud Héritier', 'Katia Aresti'],
    youtube: 'FZdOe1gszV4',
    mp3: 'https://traffic.libsyn.com/lescastcodeurs/LesCastCodeurs-Episode-343.mp3',
    summary:
      "MCP devient stateless, une étude JetBrains confirme l'essor des agents de code, JDK 27 généralise G1 et active les en-têtes d'objets compacts par défaut, Kotlin 2.4 stabilise les context parameters et une API JSON se prépare dans le JDK.",
    topics: ['JDK 27', 'MCP stateless', 'Kotlin 2.4', 'ADTs en Java', 'Cloud'],
    chapters: [
      { startSec: 0, title: 'Trois pannes IA simultanées et câble débranché', section: 'Intro' },
      { startSec: 540, title: 'Types algébriques de données (ADTs) en Java', section: 'Langages' },
      { startSec: 1180, title: 'JDK 27 : G1 par défaut, TLS post-quantique et API PEM', section: 'Langages' },
      { startSec: 2100, title: 'Kotlin 2.4, API JSON et en-têtes d’objets compacts', section: 'JVM' },
      { startSec: 3020, title: 'MCP stateless et retour sur les agents de code', section: 'IA' }
    ],
    showNotes: [
      {
        category: 'Langages',
        items: [
          {
            title: 'Types algébriques de données (ADTs) en Java avec records et sealed interfaces',
            links: [{ label: 'rockthejvm.com', url: 'https://rockthejvm.com/articles/algebraic-data-types-in-java' }]
          },
          {
            title: 'JDK 27 : G1 par défaut, TLS post-quantique et API PEM',
            links: [{ label: 'openjdk.org/projects/jdk/27', url: 'https://openjdk.org/projects/jdk/27/' }]
          },
          {
            title: 'Kotlin 2.4 : context parameters et outillage',
            links: [{ label: 'kotlinlang.org/docs/whatsnew24.html', url: 'https://kotlinlang.org/docs/whatsnew24.html' }]
          },
          {
            title: 'JEP 540 : une API JSON simple intégrée au JDK (incubation)',
            links: [{ label: 'openjdk.org/jeps/540', url: 'https://openjdk.org/jeps/540' }]
          }
        ]
      },
      {
        category: 'Librairies et Infrastructure',
        items: [
          {
            title: 'Quarkus 3.36, 3.37 et 3.38 : la dernière ligne droite avant Quarkus 4',
            links: [{ label: 'quarkus.io/blog', url: 'https://quarkus.io/blog/quarkus-3-38-released/' }]
          },
          {
            title: 'Micronaut Framework 5.1.0 : injection, IA et sécurité renforcées',
            links: [{ label: 'Release v5.1.0', url: 'https://github.com/micronaut-projects/micronaut-platform/releases/tag/v5.1.0' }]
          },
          {
            title: 'Kubernetes 1.36 (Haru) : sécurité renforcée et alignement IA',
            links: [{ label: 'infoq.com', url: 'https://www.infoq.com/news/2026/05/kubernetes-1-36-released' }]
          }
        ]
      },
      {
        category: 'Data et Intelligence Artificielle',
        items: [
          {
            title: 'MCP 2026-07-28 : le protocole devient stateless',
            links: [{ label: 'blog.modelcontextprotocol.io', url: 'https://blog.modelcontextprotocol.io/posts/2026-07-28' }]
          },
          {
            title: 'LangChain4j 1.17 à 1.19 et Embabel 1.0 GA',
            links: [{ label: 'Embabel v1.0.0', url: 'https://github.com/embabel/embabel-agent/releases/tag/v1.0.0' }]
          }
        ]
      }
    ]
  },
  {
    number: 342,
    title: 'LCC 342 - Bun en Rust, TypeScript en Go',
    shortTitle: 'Bun en Rust, TypeScript en Go',
    date: '21/07/2026',
    recorded: '17 juillet 2026',
    duration: '1 h 10 min',
    durationSec: 4200,
    hosts: ['Emmanuel Bernard', 'Guillaume Laforge', 'Antonio Goncalves', 'Arnaud Héritier', 'Katia Aresti'],
    youtube: 'XZAffYHgdkg',
    mp3: 'https://traffic.libsyn.com/lescastcodeurs/LesCastCodeurs-Episode-342.mp3',
    summary:
      "Réécritures assistées par IA avec Bun qui passe en Rust et TypeScript 7 en Go, huit à douze fois plus rapide. Aussi au menu : Jakarta EE souverain, le débat BigDecimal contre double en Java, et comment évaluer la vélocité réelle avec ou sans agent de code.",
    topics: ['TypeScript 7', 'Rust', 'Jakarta EE', 'BigDecimal', 'Claude Code'],
    chapters: [
      { startSec: 0, title: 'Introduction et la fièvre des réécritures', section: 'Intro' },
      { startSec: 480, title: 'Bun migre de Zig vers Rust en onze jours', section: 'Outillage' },
      { startSec: 1210, title: 'TypeScript 7 réécrit en Go : 8 à 12 fois plus rapide', section: 'Web' },
      { startSec: 2040, title: 'Montants monétaires en Java : BigDecimal, double ou point fixe', section: 'Langages' },
      { startSec: 2980, title: 'Jakarta EE souverain et vélocité d’équipe sans agent', section: 'Société' }
    ],
    showNotes: [
      {
        category: 'Langages et Librairies',
        items: [
          {
            title: 'Montants monétaires en Java : BigDecimal, double ou point fixe',
            links: [{ label: 'blog.frankel.ch', url: 'https://blog.frankel.ch/bigdecimal-vs-double/' }]
          },
          {
            title: 'Nouveautés d’Hibernate ORM 8.0',
            links: [{ label: 'docs.hibernate.org/orm/8.0', url: 'https://docs.hibernate.org/orm/8.0/whats-new/' }]
          }
        ]
      },
      {
        category: 'Outillage',
        items: [
          {
            title: 'La réécriture de Bun en Rust et la réaction du créateur de Zig',
            links: [
              { label: 'bun.com/blog', url: 'https://bun.com/blog/bun-in-rust' },
              { label: 'andrewkelley.me', url: 'https://andrewkelley.me/post/my-thoughts-bun-rust-rewrite.html' }
            ]
          },
          {
            title: 'Vidocq : un runtime Jakarta EE et MicroProfile souverain',
            links: [{ label: 'vidocq.dev', url: 'https://vidocq.dev/posts/vidocq-a-sovereign-jakarta-ee-and-microprofile-runtime/' }]
          },
          {
            title: 'Nouveautés de Git 2.55',
            links: [{ label: 'github.blog', url: 'https://github.blog/open-source/git/highlights-from-git-2-55/' }]
          }
        ]
      },
      {
        category: 'Web et Organisation',
        items: [
          {
            title: 'Comprendre la nouvelle méthode HTTP QUERY',
            links: [{ label: 'kreya.app/blog', url: 'https://kreya.app/blog/new-http-query-method-explained/' }]
          },
          {
            title: 'OkHttp, Okio, Retrofit et SQLDelight rejoignent Commonhaus',
            links: [{ label: 'commonhaus.org', url: 'https://www.commonhaus.org/activity/315.html' }]
          }
        ]
      }
    ]
  }
];

export const TEAM = [
  {
    name: 'Emmanuel Bernard',
    role: 'Co-fondateur et architecte données',
    org: 'Red Hat, Hibernate, Quarkus',
    gravatar: '34a47bd77922181070aef96782110714',
    bio: "Java Champion et Distinguished Engineer chez Red Hat. Connu pour ses travaux sur Hibernate, Quarkus et les standards Java, il lance Les Cast Codeurs en 2009 pour partager sa veille technologique.",
    links: [
      { label: 'Site', url: 'https://emmanuelbernard.com' },
      { label: 'Blog', url: 'https://emmanuelbernard.com/blog/' }
    ],
    alumni: false
  },
  {
    name: 'Arnaud Héritier',
    role: 'Engineering Efficiency et build',
    org: 'Doctolib, Jenkins, Apache Maven',
    gravatar: '9dec3dd95fe76a6719fae939b368d1a5',
    bio: "Spécialisé dans l'outillage développeur, la livraison continue et le packaging applicatif. Contributeur historique de Jenkins et Apache Maven, et co-organisateur de Devoxx France.",
    links: [
      { label: 'Blog', url: 'https://www.aheritier.net/' }
    ],
    alumni: false
  },
  {
    name: 'Guillaume Laforge',
    role: 'Developer Advocate Cloud et IA',
    org: 'Google Cloud, Apache Groovy, LangChain4j',
    gravatar: '137d3908243acfc30e126615d59d4e6d',
    bio: "Co-fondateur d'Apache Groovy, auteur de Groovy in Action et Developer Advocate chez Google Cloud. Conférencier régulier en Europe et aux États-Unis autour du JVM, du cloud et de l'IA générative.",
    links: [
      { label: 'Blog', url: 'https://glaforge.dev/' }
    ],
    alumni: false
  },
  {
    name: 'Antonio Goncalves',
    role: 'Principal Software Engineer',
    org: 'Microsoft, auteur Java EE et Quarkus',
    gravatar: '1fc6aa04011b2f0f9721df913b0fd415',
    bio: "Créateur du Paris JUG, co-fondateur de Devoxx France et auteur de référence sur Java EE, Jakarta EE, Bean Validation, JPA et Quarkus.",
    links: [
      { label: 'Blog', url: 'https://www.antoniogoncalves.org/' },
      { label: 'Livres', url: 'https://agoncal.teachable.com/' }
    ],
    alumni: false
  },
  {
    name: 'Katia Aresti',
    role: 'Principal Software Engineer',
    org: 'Red Hat, Infinispan',
    gravatar: '04e3a46efd2e243319b1bf9f7ef316f7',
    bio: "Java Champion depuis 2019, spécialisée sur Infinispan et les architectures distribuées avec Quarkus et Spring Boot. Membre de Devoxx France, Duchess France et des Cast Codeurs depuis 2023.",
    links: [
      { label: 'Profil', url: 'https://twitter.com/karesti' }
    ],
    alumni: false
  },
  {
    name: 'Audrey Neveu',
    role: 'Alumni',
    org: 'Duchess France, Devoxx4Kids',
    gravatar: '7e357ae5b0366a29f1f54434791ddefd',
    bio: "Engagée dans la communauté Java à travers Duchess France, le Paris JUG, Devoxx France et l'initiation des plus jeunes au code avec Devoxx4Kids.",
    links: [],
    alumni: true
  },
  {
    name: 'Vincent Massol',
    role: 'Alumni',
    org: 'XWiki',
    gravatar: '0b17060fd5b56172e81e4bfbbcb438e0',
    bio: "Contributeur historique et co-animateur de la première époque des Cast Codeurs, créateur d'outils open source Java et de XWiki.",
    links: [
      { label: 'Blog', url: 'https://massol.net/' }
    ],
    alumni: true
  }
];

export const SEARCH_CORPUS = [
  {
    id: 'hit-1',
    episode: 346,
    year: 2026,
    date: '15/12/2026',
    title: 'LCC 346 - Un lapin râle contre Rust',
    startSec: 940,
    speaker: 'Emmanuel Bernard',
    format: 'news',
    scope: 'Audio',
    score: '98 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['quarkus', 'quarkus 4', 'java 21', 'vert.x', 'jackson'],
    excerpt:
      'Quarkus 4.0 est sorti avec Java 21 comme socle minimal, Vert.x 5 et Jackson 3. Le gain se voit surtout sur la propreté des API internes et la transition fluide pour les extensions déjà à jour.'
  },
  {
    id: 'hit-2',
    episode: 346,
    year: 2026,
    date: '15/12/2026',
    title: 'LCC 346 - Un lapin râle contre Rust',
    startSec: 1510,
    speaker: 'Katia Aresti',
    format: 'news',
    scope: 'Audio',
    score: '95 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['langchain4j', 'rag', 'ia', 'agent', 'decision'],
    excerpt:
      'Dans LangChain4j 1.24.0, les decision models arrivent pour filtrer et reranker un RAG sans mobiliser un modèle géant à chaque étape. On gagne en latence et en coût sur les flux agentiques.'
  },
  {
    id: 'hit-3',
    episode: 346,
    year: 2026,
    date: '15/12/2026',
    title: 'LCC 346 - Un lapin râle contre Rust',
    startSec: 1930,
    speaker: 'Arnaud Héritier',
    format: 'news',
    scope: 'Audio',
    score: '94 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['virtual threads', 'loom', 'spring', 'spring boot', 'stream'],
    excerpt:
      'Stream-Source propose un modèle de streaming de données taillé pour les virtual threads chez Spring. Quand on peut écrire du code séquentiel lisible sans perdre en débit, beaucoup d’équipes respirent.'
  },
  {
    id: 'hit-4',
    episode: 346,
    year: 2026,
    date: '15/12/2026',
    title: 'LCC 346 - Un lapin râle contre Rust',
    startSec: 3910,
    speaker: 'Emmanuel Bernard',
    format: 'news',
    scope: 'Audio',
    score: '92 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['rust', 'curl', 'ia', 'daniel stenberg', 'rewrite'],
    excerpt:
      'Daniel Stenberg explique pourquoi les réécritures automatiques de curl en Rust passent à côté de vingt-cinq ans de cas limites et de maintenance réelle. Générer du code n’est pas maintenir un projet.'
  },
  {
    id: 'hit-5',
    episode: 345,
    year: 2026,
    date: '17/11/2026',
    title: 'LCC 345 - Rust in peace, Java ressuscite',
    startSec: 840,
    speaker: 'Guillaume Laforge',
    format: 'news',
    scope: 'Audio',
    score: '96 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['jdk 28', 'structured concurrency', 'jep 543', 'jep 544', 'aot', 'virtual threads'],
    excerpt:
      'La Structured Concurrency est enfin finalisée avec la JEP 543 dans JDK 28, aux côtés du cache AOT étendu par la JEP 544. On arrive à une maturité très solide pour la programmation concurrente en Java.'
  },
  {
    id: 'hit-6',
    episode: 345,
    year: 2026,
    date: '17/11/2026',
    title: 'LCC 345 - Rust in peace, Java ressuscite',
    startSec: 1380,
    speaker: 'Emmanuel Bernard',
    format: 'news',
    scope: 'Audio',
    score: '93 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['rust', 'java', 'benchmark', 'rewrite', 'performance'],
    excerpt:
      'Sur des charges applicatives complètes, réécrire en Java moderne avec un JIT bien chaud tient très souvent la comparaison face à Rust, avec un coût de développement nettement plus faible pour une équipe entreprise.'
  },
  {
    id: 'hit-7',
    episode: 344,
    year: 2026,
    date: '20/10/2026',
    title: 'LCC 344 - Feature flags - 2^n raisons de ne pas dormir la nuit',
    startSec: 980,
    speaker: 'Emmanuel Bernard',
    format: 'news',
    scope: 'Show notes',
    score: '91 %',
    modes: ['hybrid', 'keyword'],
    terms: ['quarkus', 'hibernate', 'jakarta ee', 'jakarta persistence'],
    excerpt:
      'Hibernate ORM 8.0 enchaîne les bêtas sur la voie de Jakarta Persistence 4.0, tandis que Quarkus 3.40 LTS assure la transition vers Quarkus 4.0.'
  },
  {
    id: 'hit-8',
    episode: 346,
    year: 2026,
    date: '15/12/2026',
    title: 'LCC 346 - Un lapin râle contre Rust',
    startSec: 2890,
    speaker: 'Katia Aresti',
    format: 'news',
    scope: 'Audio',
    score: '89 %',
    modes: ['hybrid', 'keyword'],
    terms: ['nabaztag', 'karotz', 'outillage', 'lapin'],
    excerpt:
      'Ressortez vos Nabaztag et Karotz du placard : la communauté a publié un nouveau firmware pour redonner vie aux lapins communicants, un clin d’œil parfait à la culture dev.'
  },
  {
    id: 'hit-9',
    episode: 346,
    year: 2026,
    date: '15/12/2026',
    title: 'LCC 346 - Un lapin râle contre Rust',
    startSec: 2410,
    speaker: 'Arnaud Héritier',
    format: 'news',
    scope: 'Show notes',
    score: '90 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['postgresql', 'postgresql 19', 'data', 'sql'],
    excerpt:
      'PostgreSQL 19 apporte plan advice, REPACK CONCURRENTLY et read-your-writes, des évolutions concrètes pour garder la maîtrise de la base en production.'
  },
  {
    id: 'hit-10',
    episode: 342,
    year: 2026,
    date: '21/07/2026',
    title: 'LCC 342 - Bun en Rust, TypeScript en Go',
    startSec: 2980,
    speaker: 'Antonio Goncalves',
    format: 'news',
    scope: 'Audio',
    score: '87 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['jakarta ee', 'java ee', 'souverain', 'standard'],
    excerpt:
      'Reprendre les standards Jakarta EE avec des implémentations européennes montre que l’écosystème reste vivant, interopérable et moins dépendant d’un unique éditeur.'
  },
  {
    id: 'hit-11',
    episode: 325,
    year: 2025,
    date: '14/04/2025',
    title: 'LCC 325 - Cache AOT et retour d’expérience JDK 24',
    startSec: 1620,
    speaker: 'Guillaume Laforge',
    format: 'news',
    scope: 'Audio',
    score: '88 %',
    modes: ['hybrid', 'keyword', 'semantic'],
    terms: ['jep 483', 'aot', 'jdk 24', 'startup', 'jvm'],
    excerpt:
      'La JEP 483 pose les bases du chargement et du linkage ahead-of-time dans HotSpot. Pour les microservices Java classiques, c’est une avancée pragmatique sans basculer tout de suite vers du natif.'
  },
  {
    id: 'hit-12',
    episode: 280,
    year: 2022,
    date: '18/10/2022',
    title: 'LCC 280 - Interview projet Loom et virtual threads',
    startSec: 2145,
    speaker: 'Emmanuel Bernard',
    format: 'interview',
    scope: 'Audio',
    score: '86 %',
    modes: ['hybrid', 'semantic'],
    terms: ['virtual threads', 'loom', 'java 21', 'concurrence'],
    excerpt:
      'L’ambition des virtual threads n’est pas seulement la performance brute : c’est de rendre à nouveau la stacktrace compréhensible et le code métier débogable en production.'
  }
];

export const SEARCH_PRESETS = [
  { label: 'Quarkus 4', query: 'Quarkus 4' },
  { label: 'Virtual Threads', query: 'Virtual Threads' },
  { label: 'Rust', query: 'Rust' },
  { label: 'LangChain4j', query: 'LangChain4j' },
  { label: 'Jakarta EE', query: 'Jakarta EE' },
  { label: 'JEP 483', query: 'JEP 483' }
];

export const ASK_EXAMPLES = [
  {
    id: 'rust',
    prompt: 'Comment leur avis sur Rust a-t-il évolué entre 2018 et 2026 ?',
    model: 'Gemini + 14 extraits indexés',
    summary:
      "Entre 2018 et 2026, le ton des Cast Codeurs passe de la curiosité technique pour un langage système exigeant à une posture pragmatique face à la mode des réécritures totales.",
    points: [
      {
        heading: 'La maturité sur le système et l’outillage',
        body: 'Le consensus salue Rust pour les binaires bas niveau, les CLI et les compilateurs rapides comme TypeScript porté en Rust ou Go.',
        cite: { episode: 342, startSec: 480, label: 'Ep #342 @ 08:00' }
      },
      {
        heading: 'La nuance sur les réécritures face à Java moderne',
        body: 'Sur les applications métier, l’équipe rappelle régulièrement qu’une JVM moderne soutient la comparaison en performance une fois échauffée, pour une vélocité d’équipe souvent supérieure.',
        cite: { episode: 345, startSec: 1380, label: 'Ep #345 @ 23:00' }
      },
      {
        heading: 'La critique des réécritures générées par IA',
        body: 'En décembre 2026, le débat autour de curl souligne que réécrire la syntaxe en Rust ne remplace jamais les années de tests de régression et d’expertise métier.',
        cite: { episode: 346, startSec: 3910, label: 'Ep #346 @ 65:10' }
      }
    ],
    sources: [
      { episode: 346, startSec: 3910, speaker: 'Emmanuel Bernard', quote: 'Générer du code n’est pas maintenir un projet mature de vingt-cinq ans.' },
      { episode: 345, startSec: 1380, speaker: 'Emmanuel Bernard', quote: 'Réécrire en Java moderne tient la route face à Rust sur des charges métier.' },
      { episode: 342, startSec: 480, speaker: 'Guillaume Laforge', quote: 'La migration de Bun vers Rust relance la question du coût réel des rewrites.' }
    ]
  },
  {
    id: 'loom',
    prompt: 'Quels arguments reviennent sur les Virtual Threads et le projet Loom ?',
    model: 'Gemini + 11 extraits indexés',
    summary:
      'Pour les hôtes, les virtual threads marquent un retour à une simplicité de code précieuse, complétée progressivement par les bibliothèques récentes et la Structured Concurrency.',
    points: [
      {
        heading: 'Lisibilité et débogage en production',
        body: 'Le principal bénéfice mis en avant est de retrouver des stacktraces linéaires et lisibles sans devoir tout réécrire en style réactif.',
        cite: { episode: 280, startSec: 2145, label: 'Ep #280 @ 35:45' }
      },
      {
        heading: 'Convergence avec la Structured Concurrency',
        body: 'Avec la JEP 543 finalisée dans JDK 28, le modèle concurrent Java gagne une gestion propre des cycles de vie des tâches parallèles.',
        cite: { episode: 345, startSec: 840, label: 'Ep #345 @ 14:00' }
      },
      {
        heading: 'Adoption dans les frameworks',
        body: 'Des approches comme Stream-Source chez Spring illustrent l’adaptation continue des frameworks pour tirer parti des virtual threads.',
        cite: { episode: 346, startSec: 1930, label: 'Ep #346 @ 32:10' }
      }
    ],
    sources: [
      { episode: 346, startSec: 1930, speaker: 'Arnaud Héritier', quote: 'Écrire du code séquentiel lisible sans perdre en débit fait respirer les équipes.' },
      { episode: 345, startSec: 840, speaker: 'Guillaume Laforge', quote: 'Structured Concurrency (JEP 543) consolide le socle ouvert par Loom.' },
      { episode: 280, startSec: 2145, speaker: 'Emmanuel Bernard', quote: 'Le vrai luxe des virtual threads, c’est la clarté des stacktraces.' }
    ]
  },
  {
    id: 'ai',
    prompt: 'Comment parlent-ils des agents IA dans le développement Java ?',
    model: 'Gemini + 19 extraits indexés',
    summary:
      "Le sujet évolue très vite entre 2024 et 2026 : d'abord centré sur les wrappers LLM et le RAG, il se déplace vers l'intégration MCP, les evals rigoureuses et le pilotage d'agents par objectifs.",
    points: [
      {
        heading: 'Reranking et decision models côté JVM',
        body: 'LangChain4j 1.24.0 introduit des modèles de décision spécialisés permettant de réduire la latence et le coût des pipelines RAG.',
        cite: { episode: 346, startSec: 1510, label: 'Ep #346 @ 25:10' }
      },
      {
        heading: 'Standardisation des protocoles',
        body: 'L’évolution de MCP vers le stateless et les extensions de skills renforcent l’interopérabilité entre éditeurs, serveurs et agents.',
        cite: { episode: 343, startSec: 3020, label: 'Ep #343 @ 50:20' }
      },
      {
        heading: 'Discipline d’ingénierie et workslop',
        body: 'L’équipe insiste sur l’évaluation systématique des prompts et alerte sur la fatigue liée aux revues de code généré sans filtre.',
        cite: { episode: 346, startSec: 2890, label: 'Ep #346 @ 48:10' }
      }
    ],
    sources: [
      { episode: 346, startSec: 1510, speaker: 'Katia Aresti', quote: 'Les decision models évitent d’appeler un modèle massif pour chaque tri RAG.' },
      { episode: 343, startSec: 3020, speaker: 'Guillaume Laforge', quote: 'MCP stateless simplifie nettement le déploiement derrière un load balancer.' }
    ]
  }
];

export const TRENDS_YEARS = [
  2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017,
  2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026
];

export const TRENDS_SERIES = {
  'Java EE / Jakarta EE': {
    id: 'jakarta',
    values: [11, 14, 15, 16, 17, 15, 14, 13, 15, 16, 14, 11, 10, 9, 8, 8, 7, 6],
    mentions: [32, 44, 51, 56, 62, 48, 41, 39, 54, 61, 47, 36, 30, 25, 22, 21, 19, 17]
  },
  'Spring Boot': {
    id: 'spring',
    values: [0, 0, 0, 0, 2, 7, 11, 13, 15, 16, 15, 15, 14, 15, 14, 14, 13, 13],
    mentions: [0, 0, 0, 0, 4, 18, 30, 38, 45, 49, 44, 42, 39, 43, 38, 39, 36, 34]
  },
  'Quarkus': {
    id: 'quarkus',
    values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 11, 14, 15, 15, 14, 15, 16, 17],
    mentions: [0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 34, 43, 47, 45, 41, 46, 51, 58]
  },
  'IA & LLM': {
    id: 'ai',
    values: [0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 2, 1, 2, 5, 16, 20, 22, 23],
    mentions: [0, 0, 0, 0, 0, 0, 2, 4, 5, 4, 4, 2, 5, 14, 62, 88, 104, 121]
  },
  'Rust': {
    id: 'rust',
    values: [0, 0, 0, 0, 0, 1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13],
    mentions: [0, 0, 0, 0, 0, 2, 4, 5, 7, 10, 13, 16, 19, 22, 26, 29, 33, 41]
  }
};

export const TRENDS_PRESETS = [
  { label: 'Frameworks JVM', terms: ['Java EE / Jakarta EE', 'Spring Boot', 'Quarkus'] },
  { label: 'Vague IA et Rust', terms: ['IA & LLM', 'Rust', 'Quarkus'] },
  { label: 'Java EE face à IA', terms: ['Java EE / Jakarta EE', 'IA & LLM'] }
];

export const TREND_DRILLDOWN = {
  2019: [
    { episode: 218, title: 'LCC 218 - Le cloud souverain est mort, vive le cloud souverain', startSec: 1240, note: 'Premiers retours marquants sur Quarkus en production et les temps de démarrage natifs.' },
    { episode: 214, title: 'LCC 214 - L’édition barbecue', startSec: 890, note: 'Discussion animée sur la transition Oracle Java EE vers Jakarta EE.' }
  ],
  2023: [
    { episode: 298, title: 'LCC 298 - L’année des grands modèles de langage', startSec: 610, note: 'Bascule nette des sujets IA dans les news et premiers usages de assistants de code.' }
  ],
  2026: [
    { episode: 346, title: 'LCC 346 - Un lapin râle contre Rust', startSec: 940, note: 'Sorties majeures de Quarkus 4.0, Spring Boot 4.2 et LangChain4j 1.24.0.' },
    { episode: 345, title: 'LCC 345 - Rust in peace, Java ressuscite', startSec: 1380, note: 'Controverse autour des réécritures en Java moderne face à Rust.' }
  ]
};

export const CLIP_SAMPLE = {
  episode: 346,
  title: 'LCC 346 - Un lapin râle contre Rust',
  speaker: 'Emmanuel Bernard',
  startSec: 940,
  endSec: 978,
  cues: [
    { id: 'c1', time: '15:40', sec: 940, speaker: 'Emmanuel Bernard', text: 'Quarkus 4.0 est sorti avec Java 21, Vert.x 5 et Jackson 3.' },
    { id: 'c2', time: '15:52', sec: 952, speaker: 'Katia Aresti', text: 'Ce qui frappe le plus, c’est la simplicité du chemin de migration pour les équipes déjà sur la branche 3.' },
    { id: 'c3', time: '16:04', sec: 964, speaker: 'Arnaud Héritier', text: 'Et quand on ajoute les virtual threads côté Stream-Source, on garde un code lisible sans sacrifier le débit.' },
    { id: 'c4', time: '16:18', sec: 978, speaker: 'Emmanuel Bernard', text: 'Générer du code avec une IA ne remplace jamais vingt-cinq ans de cas limites en production.' }
  ]
};

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
