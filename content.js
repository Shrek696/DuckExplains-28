// Each paragraph reference is one-based. Choice keys are stable across shuffled attempts.
const lessons = [
  {
    "id": 1,
    "title": "Authentication vs Authorization",
    "difficulty": "Intermediate",
    "accent": "#54BAFF",
    "paragraphs": [
      "A university develops an online portal where students, teachers and administrative employees can access academic information. Although everyone enters through the same website, their responsibilities and permissions differ considerably. A student can view personal grades, a teacher can update grades for assigned courses, and an administrator can manage enrollment records.",
      "Before accessing protected information, users must establish their identity. This process is known as authentication. The portal may ask for a password, a security key or another form of identity verification. When authentication succeeds, the system associates the current session with a particular account.",
      "However, establishing identity does not automatically determine which actions should be permitted. The system must separately evaluate authorization. Authorization determines whether a particular user is allowed to perform a requested action on a particular resource.",
      "Consider a teacher who successfully signs in to the portal. The teacher may have permission to update grades in a database course but have no responsibility for a networking course. The teacher's identity remains unchanged, yet their permissions depend on the specific resource involved.",
      "A well-designed system therefore evaluates access when protected actions are requested. Hiding an administrative button in the interface may improve usability, but the server must independently enforce the relevant permission rules.",
      "The university also follows the principle of least privilege. Each account receives only the permissions required for its responsibilities. When an employee changes departments, their access rights are reviewed and adjusted.",
      "This separation improves security and accountability. Authentication establishes identity, while authorization determines permitted actions. Both processes are necessary for protecting academic information without unnecessarily restricting legitimate work."
    ],
    "questions": [
      {
        "id": 1,
        "prompt": "A teacher signs in successfully but cannot modify grades for another department. What best explains this result?",
        "options": {
          "A": "Authentication failed.",
          "B": "Authorization rules restricted the requested action.",
          "C": "The account no longer exists.",
          "D": "The database must be unavailable."
        },
        "correct": "B",
        "explanation": "The teacher's identity was established successfully. The restriction concerns permission to modify a particular resource, which is an authorization decision.",
        "paragraph": 4,
        "why": {
          "A": "Sign-in already succeeded, so the portal recognized the teacher.",
          "C": "The active session shows that the account exists.",
          "D": "A restriction on one department is consistent with a permission rule. There is no evidence of an outage."
        }
      },
      {
        "id": 2,
        "prompt": "Why does hiding an administrative button provide insufficient protection on its own?",
        "options": {
          "A": "Buttons cannot contain text.",
          "B": "Every university employee needs administrative access.",
          "C": "The server must independently enforce permissions.",
          "D": "Authentication automatically removes all restrictions."
        },
        "correct": "C",
        "explanation": "Interface visibility controls what users see. The server must determine whether protected operations are actually permitted.",
        "paragraph": 5,
        "why": {
          "A": "The label on a button has no bearing on whether a request is permitted.",
          "B": "Most employees have no need to administer the portal.",
          "D": "Signing in identifies a user. Access rules still apply to that user."
        }
      },
      {
        "id": 3,
        "prompt": "Which decision best demonstrates least privilege?",
        "options": {
          "A": "Giving students access only to their own academic records.",
          "B": "Giving every account administrative permissions.",
          "C": "Removing all access restrictions during examinations.",
          "D": "Assigning identical permissions to every department."
        },
        "correct": "A",
        "explanation": "Least privilege limits access to what a user requires to perform legitimate responsibilities.",
        "paragraph": 6,
        "why": {
          "B": "Administrative rights exceed the needs of ordinary accounts.",
          "C": "An exam does not give every user a reason to access every record.",
          "D": "Different departments need different resources for their work."
        }
      },
      {
        "id": 4,
        "prompt": "An employee changes departments but keeps all previous permissions. Which process was most likely neglected?",
        "options": {
          "A": "Password complexity verification.",
          "B": "Website performance monitoring.",
          "C": "Database replication.",
          "D": "Access rights review."
        },
        "correct": "D",
        "explanation": "The employee's responsibilities changed. Their permissions should be reviewed to remove unnecessary access associated with the previous position.",
        "paragraph": 6,
        "why": {
          "A": "A stronger password would still leave the old permissions in place.",
          "B": "Response times tell us little about which records an employee should see.",
          "C": "Copying data between databases does not decide which rights an employee needs."
        }
      },
      {
        "id": 5,
        "prompt": "Which conclusion is best supported by the passage?",
        "options": {
          "A": "Authentication eliminates the need for authorization.",
          "B": "Verified identity alone cannot determine every permission.",
          "C": "Authorization should occur only during registration.",
          "D": "Every authenticated person should access every resource."
        },
        "correct": "B",
        "explanation": "The same authenticated identity can have different permissions depending on the requested resource and action.",
        "paragraph": 4,
        "why": {
          "A": "A successful sign-in leaves the course-specific decision open.",
          "C": "Courses and responsibilities can change after registration.",
          "D": "A shared portal serves many roles with different responsibilities."
        }
      }
    ],
    "words": 262
  },
  {
    "id": 2,
    "title": "HTTPS and TLS",
    "difficulty": "Intermediate",
    "accent": "#45EDAA",
    "paragraphs": [
      "When a visitor opens a website using HTTPS, the browser establishes a protected communication channel with the website's server. This protection is provided by Transport Layer Security, commonly known as TLS.",
      "One important purpose of TLS is confidentiality. Information exchanged over a protected connection is encrypted during transmission. This helps prevent unrelated parties from reading the contents of the communication while it travels across networks.",
      "TLS also provides integrity protection. The receiving endpoint can detect unauthorized changes to protected messages during transmission. Confidentiality and integrity address different problems. Information may remain private while still requiring protection against modification.",
      "A third important function involves authentication of the website's identity. During connection establishment, the browser evaluates information associated with a digital certificate. Relevant checks include whether the certificate matches the requested domain, whether it is within its validity period and whether its trust chain is acceptable.",
      "Nevertheless, a valid HTTPS connection does not establish that the business operating the website is honest. A dishonest organization may operate a website with a valid certificate and an encrypted connection. Visitors must still consider the identity, reputation and purpose of the website.",
      "Protection also has boundaries. HTTPS protects information during transport between communicating endpoints. It does not automatically determine how the receiving organization stores, processes or shares the information after receiving it.",
      "For organizations handling sensitive information, HTTPS is therefore one component of a broader security strategy. Access controls, appropriate storage practices, software maintenance and responsible information handling remain important. Understanding these boundaries helps users avoid confusing a protected connection with a completely trustworthy service."
    ],
    "questions": [
      {
        "id": 6,
        "prompt": "Which security objective concerns preventing unauthorized parties from reading transmitted information?",
        "options": {
          "A": "Availability.",
          "B": "Authentication.",
          "C": "Confidentiality.",
          "D": "Scalability."
        },
        "correct": "C",
        "explanation": "Confidentiality concerns keeping information private from unauthorized parties.",
        "paragraph": 2,
        "why": {
          "A": "Availability concerns whether the service is reachable.",
          "B": "Authentication checks identity. It does not by itself conceal a message.",
          "D": "Scalability describes handling changes in demand."
        }
      },
      {
        "id": 7,
        "prompt": "Why can a dishonest website still use HTTPS?",
        "options": {
          "A": "A protected connection does not establish business honesty.",
          "B": "HTTPS is available only to dishonest organizations.",
          "C": "Certificates automatically approve every business decision.",
          "D": "HTTPS prevents browsers from checking domains."
        },
        "correct": "A",
        "explanation": "A certificate can support verification of a domain's identity without establishing whether the organization operating it is trustworthy.",
        "paragraph": 5,
        "why": {
          "B": "Any operator meeting the certificate requirements can use HTTPS.",
          "C": "A certificate check does not evaluate how a business treats its customers.",
          "D": "The browser checks the requested domain against the certificate."
        }
      },
      {
        "id": 8,
        "prompt": "Which property helps detect unauthorized changes during protected communication?",
        "options": {
          "A": "Replication.",
          "B": "Compression.",
          "C": "Availability.",
          "D": "Integrity."
        },
        "correct": "D",
        "explanation": "Integrity protection helps the receiving endpoint detect unauthorized modification of protected information.",
        "paragraph": 3,
        "why": {
          "A": "Replication makes copies and can also copy a changed value.",
          "B": "Compression reduces the size of data without establishing its authenticity.",
          "C": "A message can be available even when it has been altered."
        }
      },
      {
        "id": 9,
        "prompt": "A website receives information through HTTPS and later stores it carelessly. What does this demonstrate?",
        "options": {
          "A": "HTTPS cannot encrypt transmitted information.",
          "B": "Transport protection has boundaries.",
          "C": "The website must have an expired certificate.",
          "D": "The browser has automatically lost its identity."
        },
        "correct": "B",
        "explanation": "HTTPS protects data during transmission. Storage and later processing require separate protections.",
        "paragraph": 6,
        "why": {
          "A": "Careless storage can follow a fully encrypted transfer.",
          "C": "A storage mistake provides no evidence about certificate dates.",
          "D": "The example concerns data handling at the destination, independent of browser identity."
        }
      },
      {
        "id": 10,
        "prompt": "Which combination best represents the protections described in the passage?",
        "options": {
          "A": "Encryption, integrity and server identity verification.",
          "B": "Advertising, personalization and analytics.",
          "C": "Compression, caching and database indexing.",
          "D": "Password generation, account deletion and backups."
        },
        "correct": "A",
        "explanation": "The passage describes confidentiality, integrity and website authentication as important TLS functions.",
        "paragraph": 4,
        "why": {
          "B": "Those are website features that can operate over many kinds of connections.",
          "C": "These techniques address performance and data access.",
          "D": "These are account or operational tasks carried out separately from the TLS connection."
        }
      }
    ],
    "words": 260
  },
  {
    "id": 3,
    "title": "Database Normalization",
    "difficulty": "Advanced",
    "accent": "#B794FF",
    "paragraphs": [
      "A small online retailer initially stores all customer and order information in a single database table. Each row contains an order number, customer identifier, customer name, email address, product identifier, product name and quantity.",
      "This arrangement appears convenient because employees can retrieve most information without combining multiple tables. However, the design creates unnecessary duplication. Customers who place several orders have their names and email addresses repeated across numerous records.",
      "Suppose a customer changes their email address. Every relevant record must be updated consistently. If one record retains the previous address, the database contains conflicting information about the same customer. This problem is an example of an update anomaly.",
      "The retailer may also experience a deletion anomaly. If the final order associated with a particular customer is removed, the only stored information about that customer might disappear at the same time.",
      "Normalization addresses such problems by organizing information according to its relationships and dependencies. The retailer could create separate Customers, Products, Orders and OrderItems tables. Customer information would be maintained in the Customers table, while Orders would reference the appropriate customer identifier.",
      "The OrderItems table could represent the relationship between orders and products, including quantities. A single order could contain several products, and the same product could appear in multiple orders.",
      "This structure reduces unnecessary repetition and makes certain consistency rules easier to enforce. However, retrieving a complete order summary may require combining information from several tables through joins.",
      "Database design therefore involves trade-offs. Normalization can improve consistency and maintainability, while specific reporting workloads may benefit from carefully managed denormalized structures. The appropriate design depends on data integrity requirements, access patterns, performance measurements and the purpose of the system."
    ],
    "questions": [
      {
        "id": 11,
        "prompt": "Which situation represents an update anomaly?",
        "options": {
          "A": "A new customer places an order.",
          "B": "An order contains multiple products.",
          "C": "One customer's repeated email addresses become inconsistent.",
          "D": "A query returns products in alphabetical order."
        },
        "correct": "C",
        "explanation": "An update anomaly occurs when duplicated information must be changed in multiple locations and those changes are applied inconsistently.",
        "paragraph": 3,
        "why": {
          "A": "A new order need not change an existing customer detail.",
          "B": "Multiple products are an ordinary feature of orders.",
          "D": "Sorting changes the presentation of a result without changing stored addresses."
        }
      },
      {
        "id": 12,
        "prompt": "Why might deleting the final order cause a problem in the original design?",
        "options": {
          "A": "The database automatically becomes read-only.",
          "B": "The customer's only stored information may disappear.",
          "C": "Every product becomes unavailable.",
          "D": "All database relationships are automatically normalized."
        },
        "correct": "B",
        "explanation": "Customer information and order information are stored together. Removing one record may unintentionally remove information about another entity.",
        "paragraph": 4,
        "why": {
          "A": "Deleting a record does not change write permissions.",
          "C": "The example concerns a customer's last record, with no evidence of a storewide outage.",
          "D": "Normalization requires a change in table design."
        }
      },
      {
        "id": 13,
        "prompt": "What is the main purpose of OrderItems?",
        "options": {
          "A": "Store employee passwords.",
          "B": "Replace every other table.",
          "C": "Store customer addresses.",
          "D": "Represent relationships between orders and products."
        },
        "correct": "D",
        "explanation": "OrderItems connects individual orders with products and stores relationship-specific information such as quantity.",
        "paragraph": 6,
        "why": {
          "A": "Employee credentials describe neither an order nor its products.",
          "B": "The links still need the referenced orders and products.",
          "C": "Addresses describe customers, while quantities describe individual order lines."
        }
      },
      {
        "id": 14,
        "prompt": "Which consequence may follow successful normalization?",
        "options": {
          "A": "Complete reports may require additional joins.",
          "B": "All queries become faster automatically.",
          "C": "Primary keys become unnecessary.",
          "D": "Every table must contain identical columns."
        },
        "correct": "A",
        "explanation": "Related information is distributed across separate tables. A complete report may need joins to reconstruct the required view.",
        "paragraph": 7,
        "why": {
          "B": "Join costs and access patterns affect each query differently.",
          "C": "Separate tables still need reliable ways to identify rows.",
          "D": "Each table describes a different entity or relationship and needs its own attributes."
        }
      },
      {
        "id": 15,
        "prompt": "A reporting system deliberately duplicates selected data after measuring query performance. Which conclusion is reasonable?",
        "options": {
          "A": "The system has abandoned database design.",
          "B": "Every normalized database is unsuitable for reporting.",
          "C": "Controlled denormalization can support specific workloads.",
          "D": "Duplication always improves data integrity."
        },
        "correct": "C",
        "explanation": "The passage describes deliberate denormalization as a possible performance trade-off when duplication is carefully managed.",
        "paragraph": 8,
        "why": {
          "A": "Choosing duplication based on measurements is a design decision.",
          "B": "One measured workload cannot establish how all reports will perform.",
          "D": "Multiple copies can drift apart unless updates are coordinated."
        }
      }
    ],
    "words": 278
  },
  {
    "id": 4,
    "title": "APIs and Microservices",
    "difficulty": "Advanced",
    "accent": "#FF9F43",
    "paragraphs": [
      "An e-commerce company begins with a single application responsible for customer accounts, inventory, payments and order processing. These components are packaged and deployed together. This architecture is commonly described as a monolith.",
      "Initially, the arrangement is practical. Developers can run the application locally, follow transactions through one codebase and release changes using a single deployment process.",
      "As the company grows, different teams become responsible for individual business capabilities. Inventory changes frequently, while the payment component requires particularly careful testing. A release affecting one component may require coordination across the entire application.",
      "The company considers dividing the application into independently deployable services. An inventory service would manage available products, an order service would manage purchases, and a payment service would process transactions. Each service would expose a defined interface, often through an application programming interface, or API.",
      "This approach provides opportunities for independent development and scaling. For example, the inventory service could receive additional computing resources during a popular product launch without increasing the capacity of every other service.",
      "However, separating components introduces operational complexity. Communication that previously occurred inside one application may now travel across a network. Individual services can become temporarily unavailable, responses may be delayed, and information may require coordination across multiple storage systems.",
      "The company must therefore invest in monitoring, reliable communication, appropriate service boundaries and clearly documented interfaces.",
      "Microservices can support organizational independence and flexible deployment, but they also create additional responsibilities. A well-structured monolith may remain an effective choice for a smaller team whose application has limited operational complexity."
    ],
    "questions": [
      {
        "id": 16,
        "prompt": "What initially makes the monolithic application practical?",
        "options": {
          "A": "Every component requires a separate network.",
          "B": "It provides a simpler development and deployment process.",
          "C": "It eliminates the need for testing.",
          "D": "It guarantees unlimited scalability."
        },
        "correct": "B",
        "explanation": "The original application can be developed, executed and deployed as one coordinated unit.",
        "paragraph": 2,
        "why": {
          "A": "Components in one application can communicate through ordinary function calls.",
          "C": "A shared deployment still needs tests for the behavior of each component.",
          "D": "A single deployment can hit resource limits as traffic grows."
        }
      },
      {
        "id": 17,
        "prompt": "What advantage could the inventory service gain during a product launch?",
        "options": {
          "A": "Automatic elimination of network delays.",
          "B": "Complete independence from all business information.",
          "C": "Removal of customer authentication.",
          "D": "Independent resource scaling."
        },
        "correct": "D",
        "explanation": "The inventory service can receive additional capacity without requiring every other service to scale equally.",
        "paragraph": 5,
        "why": {
          "A": "Adding capacity does not remove network latency.",
          "B": "Inventory still depends on product and order information.",
          "C": "An increase in capacity does not change who may access customer accounts."
        }
      },
      {
        "id": 18,
        "prompt": "Why might microservices introduce additional failures?",
        "options": {
          "A": "Communication between services can experience network problems.",
          "B": "APIs prevent applications from exchanging information.",
          "C": "Independent services cannot store information.",
          "D": "Multiple services eliminate monitoring."
        },
        "correct": "A",
        "explanation": "Network communication introduces possible delays, temporary unavailability and coordination problems.",
        "paragraph": 6,
        "why": {
          "B": "An API specifies how services can exchange information.",
          "C": "Independent services can manage their own data stores.",
          "D": "More network boundaries give the team additional points to monitor."
        }
      },
      {
        "id": 19,
        "prompt": "What role does an API primarily perform in this architecture?",
        "options": {
          "A": "Physically connects network cables.",
          "B": "Automatically repairs databases.",
          "C": "Defines how software components interact.",
          "D": "Replaces all application logic."
        },
        "correct": "C",
        "explanation": "An API provides a defined interface through which components can request functionality or exchange data.",
        "paragraph": 4,
        "why": {
          "A": "Cabling provides physical connectivity below the software interface.",
          "B": "Repairing stored data requires separate recovery mechanisms.",
          "D": "The service still needs code to perform the requested operation."
        }
      },
      {
        "id": 20,
        "prompt": "Which organization might reasonably retain a monolith?",
        "options": {
          "A": "An organization requiring independent deployment everywhere.",
          "B": "A small team with limited operational complexity.",
          "C": "A company with no development environment.",
          "D": "An organization that refuses to maintain software."
        },
        "correct": "B",
        "explanation": "The additional operational costs of distributed services may provide limited benefits for a smaller application.",
        "paragraph": 8,
        "why": {
          "A": "A shared deployment conflicts with a requirement to release each component separately.",
          "C": "Both architectures need a way to develop and test changes.",
          "D": "A monolith still needs maintenance, testing and updates."
        }
      }
    ],
    "words": 254
  },
  {
    "id": 5,
    "title": "Cloud Computing Architecture",
    "difficulty": "Advanced",
    "accent": "#42D9FF",
    "paragraphs": [
      "A ticket-selling company experiences highly uneven demand. During ordinary weekdays, relatively few customers use its website. When tickets for a major concert become available, thousands of visitors may arrive within minutes.",
      "The company's original infrastructure consists of several physical servers purchased to handle expected demand. Providing enough capacity for the busiest periods requires expensive equipment that remains underutilized during most of the year.",
      "Cloud computing offers an alternative approach. Computing resources can be provisioned through a provider and adjusted according to demand. The company can increase capacity during major events and reduce it afterward.",
      "Vertical scaling involves increasing the resources available to an existing machine, such as adding memory or processing capacity. Horizontal scaling involves adding more machines or application instances that share the workload.",
      "A load balancer can distribute incoming requests among available application instances. When combined with automatic scaling, this can help an application respond to changing traffic conditions.",
      "However, additional application instances do not guarantee that the entire system will scale effectively. A shared database may become a bottleneck, and external services may impose their own limitations. Starting new resources can also take time.",
      "Financial considerations remain important. Cloud resources often follow usage-based pricing, meaning poorly controlled resource consumption can generate unexpected costs. Organizations must monitor utilization, establish budgets and evaluate how their architecture responds to demand.",
      "Reliability also requires deliberate planning. Distributing resources across independent locations can reduce the impact of certain failures. Nevertheless, cloud providers and customers have different responsibilities, and organizations remain responsible for configuring and operating their own applications appropriately."
    ],
    "questions": [
      {
        "id": 21,
        "prompt": "Why does physical infrastructure create financial inefficiency in the original example?",
        "options": {
          "A": "Peak capacity remains underutilized during ordinary periods.",
          "B": "Physical servers cannot process ticket purchases.",
          "C": "Customers cannot access physical infrastructure.",
          "D": "Physical equipment never requires maintenance."
        },
        "correct": "A",
        "explanation": "Hardware purchased for rare peak periods can remain largely unused during normal demand.",
        "paragraph": 2,
        "why": {
          "B": "The original servers process purchases during normal operation.",
          "C": "Customers use the website without needing physical access to equipment.",
          "D": "Equipment may require ongoing maintenance even when it sits idle."
        }
      },
      {
        "id": 22,
        "prompt": "Which example represents horizontal scaling?",
        "options": {
          "A": "Increasing memory in one server.",
          "B": "Replacing a processor with a faster model.",
          "C": "Increasing one machine's storage capacity.",
          "D": "Adding more application instances."
        },
        "correct": "D",
        "explanation": "Horizontal scaling distributes work across additional instances or machines.",
        "paragraph": 4,
        "why": {
          "A": "More RAM increases the capacity of an existing machine.",
          "B": "A faster processor upgrades one machine in place.",
          "C": "More disk space changes the resources of a single machine."
        }
      },
      {
        "id": 23,
        "prompt": "What is the main purpose of a load balancer?",
        "options": {
          "A": "Store customer passwords.",
          "B": "Distribute incoming requests among available instances.",
          "C": "Replace all databases.",
          "D": "Automatically eliminate cloud expenses."
        },
        "correct": "B",
        "explanation": "Load balancing distributes requests across resources, helping avoid concentrating work on one instance.",
        "paragraph": 5,
        "why": {
          "A": "Credential storage belongs to an identity system.",
          "C": "Distributing requests leaves the need for persistent data unchanged.",
          "D": "Balancing traffic still consumes resources that can be billed."
        }
      },
      {
        "id": 24,
        "prompt": "Why might adding application instances fail to improve overall performance?",
        "options": {
          "A": "Additional instances always decrease processing speed.",
          "B": "Scaling prevents users from visiting the website.",
          "C": "A shared database may remain a bottleneck.",
          "D": "Cloud applications cannot use external services."
        },
        "correct": "C",
        "explanation": "Increasing capacity in one component cannot eliminate limitations elsewhere in the architecture.",
        "paragraph": 6,
        "why": {
          "A": "Extra instances can help when application capacity is the limiting factor.",
          "B": "Scaling is intended to keep the site available as demand grows.",
          "D": "Cloud applications can call external services and encounter their limits."
        }
      },
      {
        "id": 25,
        "prompt": "Which management decision best addresses unexpected cloud expenses?",
        "options": {
          "A": "Monitor consumption and establish budgets.",
          "B": "Keep every resource permanently running.",
          "C": "Disable performance monitoring.",
          "D": "Increase resources regardless of demand."
        },
        "correct": "A",
        "explanation": "Usage-based pricing makes resource monitoring and budget management important for controlling expenditure.",
        "paragraph": 7,
        "why": {
          "B": "Idle resources may still incur charges.",
          "C": "Removing monitoring leaves the team less able to detect waste.",
          "D": "Adding capacity during quiet periods can raise costs without improving service."
        }
      }
    ],
    "words": 257
  },
  {
    "id": 6,
    "title": "Network Segmentation",
    "difficulty": "Advanced",
    "accent": "#FF78B7",
    "paragraphs": [
      "A medium-sized organization operates an office network containing employee computers, visitor smartphones, shared printers and internal business services.",
      "Initially, most devices participate in the same network environment. This arrangement simplifies installation, but it makes it difficult to establish different communication policies for different categories of devices.",
      "The organization decides to introduce network segmentation. Employee devices, visitor devices and internal services are placed into separate logical zones. Communication between these zones is governed by defined access policies.",
      "Visitors require internet connectivity during meetings. However, they have no business requirement to access internal financial systems. A dedicated guest network allows the organization to provide connectivity while maintaining separation from internal resources.",
      "Employee computers may need access to shared services, but individual departments may have different requirements. For example, accounting employees may require access to financial applications that other departments rarely use.",
      "Segmentation supports the principle of least privilege by limiting unnecessary communication between categories of devices. It may also reduce the consequences of certain security incidents by restricting how broadly a problem can affect other parts of the organization.",
      "However, creating separate zones does not automatically guarantee effective protection. The organization must understand legitimate communication requirements, maintain appropriate policies and review them when business needs change.",
      "Excessive restrictions can interrupt important workflows, while overly broad permissions may undermine the original purpose of segmentation.",
      "For this reason, effective network security involves balancing protection with operational requirements. The organization documents the purpose of each zone, assigns responsibility for reviewing access and evaluates whether its policies continue to support both security and legitimate business activity."
    ],
    "questions": [
      {
        "id": 26,
        "prompt": "What motivated the organization to introduce segmentation?",
        "options": {
          "A": "Every device required additional processing power.",
          "B": "Visitors needed permanent access to financial systems.",
          "C": "Different devices required different communication policies.",
          "D": "The organization wanted identical access for everyone."
        },
        "correct": "C",
        "explanation": "Separating devices into logical zones helps the organization apply policies appropriate to different requirements.",
        "paragraph": 3,
        "why": {
          "A": "Processing capacity concerns workload size, while the office needs different access rules.",
          "B": "Guests need internet access during visits and have no financial duties.",
          "D": "Identical access would defeat the purpose of distinguishing groups."
        }
      },
      {
        "id": 27,
        "prompt": "Which arrangement best reflects least privilege?",
        "options": {
          "A": "Visitors receive unrestricted internal access.",
          "B": "Visitors receive internet access without financial-system access.",
          "C": "Every employee receives identical administrative privileges.",
          "D": "All departments automatically share every resource."
        },
        "correct": "B",
        "explanation": "Visitors receive the connectivity they require while unnecessary access to internal systems remains restricted.",
        "paragraph": 4,
        "why": {
          "A": "Internal access exceeds the connectivity needed for a visit.",
          "C": "Administrative privileges exceed the needs of many employee roles.",
          "D": "Shared access across departments ignores the special needs of accounting."
        }
      },
      {
        "id": 28,
        "prompt": "Why must segmentation policies be reviewed periodically?",
        "options": {
          "A": "Computers lose their network identity every day.",
          "B": "Every network must be completely redesigned monthly.",
          "C": "Separate zones cannot support business activity.",
          "D": "Business responsibilities and communication needs change."
        },
        "correct": "D",
        "explanation": "Changes in organizational requirements can make existing permissions inappropriate or insufficient.",
        "paragraph": 7,
        "why": {
          "A": "The passage describes changes in responsibilities without assuming daily device changes.",
          "B": "A review may require one policy adjustment instead of a redesign.",
          "C": "Appropriate rules allow useful communication across zones."
        }
      },
      {
        "id": 29,
        "prompt": "What potential disadvantage arises from excessive restrictions?",
        "options": {
          "A": "Legitimate workflows may be interrupted.",
          "B": "All devices become faster.",
          "C": "Organizational requirements disappear.",
          "D": "Every security incident becomes impossible."
        },
        "correct": "A",
        "explanation": "Security controls must preserve the communication necessary for legitimate organizational operations.",
        "paragraph": 8,
        "why": {
          "B": "Restricting a connection does not increase processing capacity.",
          "C": "The business still needs workflows even if a rule blocks them.",
          "D": "Restrictions can limit some incidents while other risks remain."
        }
      },
      {
        "id": 30,
        "prompt": "Which conclusion best reflects the passage?",
        "options": {
          "A": "Network segmentation automatically solves all security problems.",
          "B": "Every device should be completely isolated.",
          "C": "Effective segmentation requires appropriate policies and maintenance.",
          "D": "All internal services must be publicly accessible."
        },
        "correct": "C",
        "explanation": "Creating zones is only part of the solution. Effective policies, maintenance and operational understanding determine whether segmentation meets its objectives.",
        "paragraph": 7,
        "why": {
          "A": "Rules can be too broad or too restrictive even with separate zones.",
          "B": "Complete isolation would prevent employees from using shared services.",
          "D": "Internal applications can serve authorized employees without public exposure."
        }
      }
    ],
    "words": 260
  },
  {
    "id": 7,
    "title": "Memory Management",
    "difficulty": "Advanced",
    "accent": "#FFCF52",
    "paragraphs": [
      "A student opens a browser, a development environment, a database application and several large documents. Although these applications appear to run independently, they compete for a limited amount of physical memory.",
      "The operating system manages this competition through memory-management mechanisms. Modern operating systems commonly provide processes with virtual address spaces, allowing applications to work with memory addresses without directly managing physical memory locations.",
      "Virtual memory also supports isolation. Processes normally operate within their own address spaces, reducing the possibility that an ordinary programming mistake in one application will directly modify another application's private memory.",
      "Memory is commonly divided into fixed-size units called pages. The operating system maintains information about how virtual pages correspond to physical memory frames. Some pages may be available immediately in RAM, while others may require additional work before they can be accessed.",
      "When a process accesses a virtual page that requires operating system intervention, a page fault occurs. Depending on the circumstances, the system may allocate memory, retrieve information from storage or determine that the requested access is invalid.",
      "Under heavy memory pressure, the operating system may need to move less actively used information away from physical memory. Accessing information from storage is generally slower than accessing information already in RAM.",
      "If the system spends excessive time moving pages instead of completing useful application work, overall performance may deteriorate significantly. This condition is often described as thrashing.",
      "Adding physical memory can help workloads affected by memory pressure. However, performance problems may also originate from inefficient software, processor limitations or storage delays. Effective diagnosis requires examining actual resource usage before selecting an appropriate solution."
    ],
    "questions": [
      {
        "id": 31,
        "prompt": "What is one important purpose of virtual address spaces?",
        "options": {
          "A": "Eliminate all physical memory requirements.",
          "B": "Provide processes with independent memory abstractions.",
          "C": "Permanently store every application.",
          "D": "Automatically increase processor frequency."
        },
        "correct": "B",
        "explanation": "Virtual address spaces allow processes to operate with their own memory mappings and support isolation.",
        "paragraph": 3,
        "why": {
          "A": "Processes still rely on physical frames when working with resident data.",
          "C": "An address space is a process view of memory, with no promise of permanent storage.",
          "D": "Mapping memory addresses does not change the processor clock."
        }
      },
      {
        "id": 32,
        "prompt": "Which statement about page faults is correct?",
        "options": {
          "A": "They always indicate hardware damage.",
          "B": "They always terminate the application.",
          "C": "They occur only when storage is completely full.",
          "D": "They can occur during normal memory management."
        },
        "correct": "D",
        "explanation": "Page faults can trigger legitimate operating system work, including allocating memory or retrieving a page.",
        "paragraph": 5,
        "why": {
          "A": "A missing mapping can require routine work on healthy hardware.",
          "B": "After resolving a valid fault the operating system can resume the instruction.",
          "C": "A valid page may need loading even when storage has ample space."
        }
      },
      {
        "id": 33,
        "prompt": "Why can heavy memory pressure reduce performance?",
        "options": {
          "A": "Accessing storage is generally slower than accessing RAM.",
          "B": "Every page becomes permanently unavailable.",
          "C": "Memory pressure increases the number of processors.",
          "D": "Applications stop using virtual addresses."
        },
        "correct": "A",
        "explanation": "Moving information between RAM and storage introduces additional work and slower access.",
        "paragraph": 6,
        "why": {
          "B": "Pages may return to RAM when needed.",
          "C": "Memory pressure changes the demand for frames without adding processors.",
          "D": "Processes continue using virtual addresses while mappings change."
        }
      },
      {
        "id": 34,
        "prompt": "Which situation best represents thrashing?",
        "options": {
          "A": "The computer displays several application windows.",
          "B": "An application successfully allocates a small memory block.",
          "C": "Excessive page movement prevents useful processing.",
          "D": "The operating system saves a document."
        },
        "correct": "C",
        "explanation": "Thrashing occurs when memory-management activity consumes so much time that productive work suffers significantly.",
        "paragraph": 7,
        "why": {
          "A": "Open windows say little about how much time is spent paging.",
          "B": "A successful allocation alone shows no sustained loss of useful work.",
          "D": "Writing a document is useful application work and can occur without paging pressure."
        }
      },
      {
        "id": 35,
        "prompt": "Why might installing more RAM fail to solve a performance problem?",
        "options": {
          "A": "Additional RAM always decreases performance.",
          "B": "Another resource may be the actual bottleneck.",
          "C": "Physical memory is never used by applications.",
          "D": "More RAM disables virtual memory."
        },
        "correct": "B",
        "explanation": "Processor usage, inefficient applications and storage performance can also limit system performance.",
        "paragraph": 8,
        "why": {
          "A": "Extra frames can improve performance when the working set exceeds RAM.",
          "C": "Applications use physical memory through their mappings.",
          "D": "The operating system can still map virtual pages with additional physical frames."
        }
      }
    ],
    "words": 267
  },
  {
    "id": 8,
    "title": "Concurrency and Parallelism",
    "difficulty": "Very Advanced",
    "accent": "#9385FF",
    "paragraphs": [
      "A software company develops an application that processes images, retrieves information from remote services and responds to user interactions. Early versions perform these activities sequentially. When a large image is being processed, the interface may temporarily become unresponsive.",
      "The development team introduces concurrency so that multiple activities can make progress during overlapping periods. Concurrency concerns the organization of tasks. It does not necessarily require multiple processor cores.",
      "For example, one processor core can switch between tasks, allowing one activity to progress while another waits for data. This approach can improve responsiveness, particularly when applications perform significant input and output operations.",
      "Parallelism involves executing multiple computations simultaneously. A computer with several processor cores may process independent sections of an image at the same time, potentially reducing the total processing duration.",
      "Although concurrency and parallelism can improve software performance, they introduce coordination challenges. Suppose two tasks attempt to update the same shared counter. If their operations overlap without appropriate coordination, one update may be lost. The final result can depend on the timing of execution, creating a race condition.",
      "Synchronization mechanisms can coordinate access to shared resources. A lock, for example, can ensure that only one task enters a protected section at a time. However, excessive synchronization may reduce the benefits of parallel processing.",
      "Performance improvements also depend on how much of a workload can be divided into independent activities. Some operations must be completed in a particular sequence.",
      "The development team must therefore consider responsiveness, correctness, coordination costs and hardware capabilities when choosing how to organize the application's work."
    ],
    "questions": [
      {
        "id": 36,
        "prompt": "Can a computer with one processor core support concurrency?",
        "options": {
          "A": "Yes, by switching between different tasks.",
          "B": "No, concurrency always requires four cores.",
          "C": "No, every task must run simultaneously.",
          "D": "Yes, but only when the computer is offline."
        },
        "correct": "A",
        "explanation": "Concurrency allows overlapping progress. A single core can switch between tasks without executing multiple computations simultaneously.",
        "paragraph": 3,
        "why": {
          "B": "The scheduler can interleave activities on one core.",
          "C": "Simultaneous execution is a feature of parallelism. Overlapping task lifetimes suffice here.",
          "D": "A task waiting for an online response can yield the core to another task."
        }
      },
      {
        "id": 37,
        "prompt": "Which example best illustrates parallelism?",
        "options": {
          "A": "Waiting for a remote response.",
          "B": "Saving a document after editing it.",
          "C": "Processing independent image sections simultaneously.",
          "D": "Completing every task in a fixed sequence."
        },
        "correct": "C",
        "explanation": "Parallel execution allows independent computations to occur at the same time.",
        "paragraph": 4,
        "why": {
          "A": "Waiting alone describes no simultaneous computations.",
          "B": "Saving after editing describes a sequence.",
          "D": "A fixed sequence does not demonstrate simultaneous execution."
        }
      },
      {
        "id": 38,
        "prompt": "Why might a shared counter produce an incorrect result?",
        "options": {
          "A": "Every processor calculates numbers differently.",
          "B": "Shared resources cannot contain numbers.",
          "C": "Parallel tasks always use too much memory.",
          "D": "Overlapping updates may interfere with each other."
        },
        "correct": "D",
        "explanation": "Without coordination, multiple tasks may update shared state in an order that loses information.",
        "paragraph": 5,
        "why": {
          "A": "Two correct arithmetic operations can still overwrite one another's results.",
          "B": "A shared counter is specifically a numeric resource.",
          "C": "Lost updates can occur even with ample memory."
        }
      },
      {
        "id": 39,
        "prompt": "What is a possible disadvantage of excessive synchronization?",
        "options": {
          "A": "It removes every shared resource.",
          "B": "It can reduce opportunities for parallel execution.",
          "C": "It automatically creates additional processor cores.",
          "D": "It guarantees faster execution."
        },
        "correct": "B",
        "explanation": "Tasks waiting for synchronized resources may spend less time performing useful work simultaneously.",
        "paragraph": 6,
        "why": {
          "A": "A lock controls access while leaving the resource shared.",
          "C": "Coordination changes when tasks run on the available hardware.",
          "D": "Waiting for a busy lock can increase completion time."
        }
      },
      {
        "id": 40,
        "prompt": "Which workload is most suitable for parallel processing?",
        "options": {
          "A": "Independent calculations that can run simultaneously.",
          "B": "A sequence where each step requires the previous result.",
          "C": "A task waiting entirely for user input.",
          "D": "A single operation that cannot be divided."
        },
        "correct": "A",
        "explanation": "Independent computations can often be distributed across processing resources with fewer coordination requirements.",
        "paragraph": 7,
        "why": {
          "B": "A dependency on the preceding result limits simultaneous work.",
          "C": "Extra cores cannot supply the missing input from the user.",
          "D": "An indivisible operation offers no independent pieces to schedule."
        }
      }
    ],
    "words": 258
  },
  {
    "id": 9,
    "title": "Machine Learning and Overfitting",
    "difficulty": "Very Advanced",
    "accent": "#55F5A3",
    "paragraphs": [
      "A research team develops a machine learning model to predict whether customers will cancel a subscription. The available dataset contains historical information about customer activity, subscription duration and previous cancellations.",
      "The researchers divide the data into training, validation and test sets. The training set is used to learn model parameters. The validation set supports decisions about model complexity and configuration. The test set is reserved for a final evaluation after these decisions have been made.",
      "An early model achieves 78 percent accuracy on the training data and 76 percent on the validation data. The researchers then introduce a considerably more complex model that achieves 99 percent training accuracy but only 71 percent validation accuracy.",
      "Although the second model performs exceptionally well on the examples used during training, its performance on unseen validation examples is worse. This pattern suggests overfitting. The model may have learned characteristics specific to the training dataset rather than patterns that generalize reliably.",
      "The researchers consider reducing model complexity, introducing regularization and obtaining additional representative training examples. They also investigate whether the training information reflects the conditions under which the model will eventually operate.",
      "Another concern involves the distribution of cancellation events. If only five percent of customers cancel, a model that predicts no cancellations would achieve 95 percent accuracy while failing to identify any cancelling customers.",
      "The team therefore considers additional evaluation measures, including precision and recall. The appropriate choice depends on the consequences of different prediction errors.",
      "The example demonstrates that impressive training accuracy alone is insufficient evidence of an effective model. Reliable evaluation requires representative data, appropriate metrics and careful separation of training and evaluation activities."
    ],
    "questions": [
      {
        "id": 41,
        "prompt": "Which result most strongly suggests overfitting?",
        "options": {
          "A": "Training accuracy of 78% and validation accuracy of 76%.",
          "B": "Identical training and validation accuracy.",
          "C": "A smaller model using fewer parameters.",
          "D": "Training accuracy of 99% and validation accuracy of 71%."
        },
        "correct": "D",
        "explanation": "The second model performs much better on training data than on unseen validation data, suggesting poor generalization.",
        "paragraph": 4,
        "why": {
          "A": "A two-point gap provides much weaker evidence of poor generalization.",
          "B": "Equal scores show no gap between the two sets, even if both scores are poor.",
          "C": "Parameter count alone tells us little about performance on unseen data."
        }
      },
      {
        "id": 42,
        "prompt": "What is the main purpose of the validation set?",
        "options": {
          "A": "Replace the training dataset.",
          "B": "Support model selection and configuration decisions.",
          "C": "Guarantee perfect predictions.",
          "D": "Store customer account information."
        },
        "correct": "B",
        "explanation": "Validation data helps researchers compare configurations without repeatedly using the final test set.",
        "paragraph": 2,
        "why": {
          "A": "The researchers still need training examples to fit the model.",
          "C": "A useful comparison between models cannot guarantee future predictions.",
          "D": "The split is defined by how examples are used during evaluation."
        }
      },
      {
        "id": 43,
        "prompt": "Why could 95% accuracy be misleading in this example?",
        "options": {
          "A": "Accuracy cannot be expressed as a percentage.",
          "B": "Every customer is equally likely to cancel.",
          "C": "Predicting no cancellations could achieve that accuracy.",
          "D": "The training dataset contains exactly 95 customers."
        },
        "correct": "C",
        "explanation": "With only five percent cancellations, a model can achieve high accuracy by always predicting the majority class.",
        "paragraph": 6,
        "why": {
          "A": "Accuracy is a fraction of correct predictions and can be shown as a percentage.",
          "B": "The overall cancellation rate says nothing about whether individual risks are equal.",
          "D": "The percentage describes a proportion, independent of the exact sample size."
        }
      },
      {
        "id": 44,
        "prompt": "Which action could help reduce overfitting?",
        "options": {
          "A": "Introduce regularization or reduce model complexity.",
          "B": "Evaluate only the training examples.",
          "C": "Remove all independent evaluation data.",
          "D": "Select whichever model has the highest training score."
        },
        "correct": "A",
        "explanation": "Regularization and appropriate model complexity can help reduce excessive adaptation to training-specific patterns.",
        "paragraph": 5,
        "why": {
          "B": "Training scores alone can hide a widening validation gap.",
          "C": "Without independent examples the team loses evidence about generalization.",
          "D": "The model scoring 99% on training data performed worse on validation data."
        }
      },
      {
        "id": 45,
        "prompt": "Why should the final test set remain separate?",
        "options": {
          "A": "Test data cannot contain real examples.",
          "B": "Training examples are always more reliable.",
          "C": "Validation data is unnecessary.",
          "D": "Repeated model selection using test data can bias evaluation."
        },
        "correct": "D",
        "explanation": "Keeping the test set separate provides a more independent estimate of performance after model selection.",
        "paragraph": 2,
        "why": {
          "A": "Real observations can be reserved for final evaluation.",
          "B": "Familiar examples can give an overly optimistic estimate of future performance.",
          "C": "Validation helps tune the model while protecting the independence of the test set."
        }
      }
    ],
    "words": 272
  },
  {
    "id": 10,
    "title": "Distributed Systems",
    "difficulty": "Very Advanced",
    "accent": "#FF8966",
    "paragraphs": [
      "An international shopping platform maintains copies of important information across several geographic regions. Customers in different countries can access nearby servers, reducing communication delays and improving responsiveness.",
      "Maintaining multiple copies of information introduces a coordination problem. Suppose a customer purchases the final available unit of a product in one region while another customer attempts to purchase the same product from a different region.",
      "If both regions temporarily believe that the product is available, the platform may accept more orders than it can fulfill. Preventing this outcome requires a decision about how inventory information should be coordinated.",
      "Strong consistency can provide guarantees about which values operations are allowed to observe. For important inventory decisions, the platform may require coordination before confirming a purchase. This approach can improve correctness but may increase response times or reduce availability during communication failures.",
      "Other information may tolerate temporary disagreement. For example, customers viewing product recommendations may not require identical results across every region at every moment. An eventually consistent design may allow updates to propagate gradually, with replicas converging when updates stop and communication recovers.",
      "Communication failures create particularly difficult decisions. During a network partition, some servers may be unable to communicate with others. For operations requiring strict consistency, the platform may need to delay or reject certain requests instead of returning potentially conflicting results.",
      "Different parts of the same application can therefore use different consistency requirements. Inventory reservations may prioritize correctness, while recommendation systems may prioritize responsiveness.",
      "Effective distributed-system design requires understanding business consequences, failure conditions and the guarantees provided by each component. No single architectural decision is appropriate for every workload."
    ],
    "questions": [
      {
        "id": 46,
        "prompt": "Why does the platform maintain servers in several regions?",
        "options": {
          "A": "To eliminate every communication failure.",
          "B": "To prevent customers from accessing nearby information.",
          "C": "To reduce communication delays for customers.",
          "D": "To avoid storing any product information."
        },
        "correct": "C",
        "explanation": "Nearby servers can reduce the distance and communication time involved in serving customers.",
        "paragraph": 1,
        "why": {
          "A": "A local server can still lose contact with other regions.",
          "B": "The design gives customers access to nearby copies.",
          "D": "Replicas require storing additional copies of information."
        }
      },
      {
        "id": 47,
        "prompt": "What causes the inventory problem described in the passage?",
        "options": {
          "A": "Different regions temporarily hold inconsistent information.",
          "B": "Customers always purchase identical products.",
          "C": "Every server has access to too much memory.",
          "D": "The platform uses multiple programming languages."
        },
        "correct": "A",
        "explanation": "Two regions may independently believe that the final unit remains available, leading to conflicting decisions.",
        "paragraph": 3,
        "why": {
          "B": "Buying the same product is safe when reservations are coordinated.",
          "C": "Spare memory does not determine the order in which regions see purchases.",
          "D": "Two replicas running identical code can still see different updates."
        }
      },
      {
        "id": 48,
        "prompt": "Which information is most suitable for eventual consistency in this example?",
        "options": {
          "A": "Confirmation of the final inventory reservation.",
          "B": "Product recommendations.",
          "C": "A strict single-use transaction authorization.",
          "D": "A purchase requiring immediate global coordination."
        },
        "correct": "B",
        "explanation": "Temporary differences in recommendations may be acceptable because they do not have the same consequences as conflicting inventory reservations.",
        "paragraph": 5,
        "why": {
          "A": "A stale reservation can promise the same unit twice.",
          "C": "A delayed update could let two regions accept the same single-use authorization.",
          "D": "Gradual propagation cannot guarantee immediate agreement across regions."
        }
      },
      {
        "id": 49,
        "prompt": "What might happen during a network partition when an operation requires strict consistency?",
        "options": {
          "A": "All servers automatically reconnect immediately.",
          "B": "Every request must succeed without coordination.",
          "C": "The system gains unlimited processing capacity.",
          "D": "Certain requests may be delayed or rejected."
        },
        "correct": "D",
        "explanation": "When required coordination is unavailable, delaying or rejecting operations may be necessary to preserve the required consistency guarantees.",
        "paragraph": 6,
        "why": {
          "A": "A partition can persist while requests arrive.",
          "B": "Some requests need confirmation from a region that cannot be reached.",
          "C": "Losing communication does not create additional computing resources."
        }
      },
      {
        "id": 50,
        "prompt": "Which conclusion best reflects the passage on distributed systems?",
        "options": {
          "A": "Every distributed service requires identical guarantees.",
          "B": "Availability must always have the highest priority.",
          "C": "Consistency requirements should reflect business consequences.",
          "D": "Replication removes the need for architectural decisions."
        },
        "correct": "C",
        "explanation": "Different operations have different consequences. Inventory decisions and recommendations may reasonably use different consistency guarantees.",
        "paragraph": 7,
        "why": {
          "A": "Recommendations can tolerate a delay that would matter for inventory.",
          "B": "Returning immediately could confirm a sale the platform cannot fulfill.",
          "D": "Maintaining copies introduces decisions about when updates must become visible."
        }
      }
    ],
    "words": 268
  }
];
