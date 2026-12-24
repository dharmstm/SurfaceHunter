// Matrix Rain Effect
        const canvas = document.getElementById('matrix');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const chars = '01ã‚¢ã‚¤ã‚¦ã‚¨ã‚ªã‚«ã‚­ã‚¯ã‚±ã‚³ã‚µã‚·ã‚¹ã‚»ã‚½ã‚¿ãƒãƒ„ãƒ†ãƒˆãƒŠãƒ‹ãƒŒãƒãƒŽãƒãƒ’ãƒ•ãƒ˜ãƒ›ãƒžãƒŸãƒ ãƒ¡ãƒ¢ãƒ¤ãƒ¦ãƒ¨ãƒ©ãƒªãƒ«ãƒ¬ãƒ­ãƒ¯ãƒ²ãƒ³';
        const charArray = chars.split('');
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        function drawMatrix() {
            ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#00ffee';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        setInterval(drawMatrix, 50);

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        // Page Switching
        function switchPage(page) {
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.remove('active');
            });
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });

            if (page === 'dorkware') {
                document.getElementById('dorkware-page').classList.add('active');
                event.target.closest('.nav-link').classList.add('active');
            } else if (page === 'owasp') {
                document.getElementById('owasp-page').classList.add('active');
                event.target.closest('.nav-link').classList.add('active');
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Dorkware Categories
        const dorkwareCategories = [
            {
                name: "Login Pages",
                icon: "🔐",
                description: "Discover admin panels, authentication portals, and login endpoints",
                severity: "high",
                queries: [
                    'inurl:login | inurl:signin | intitle:login | intitle:signin | intext:"Admin Login" | inurl:"/admin/login" | intitle:"Admin Login" | inurl:admin | inurl:administrator | inurl:auth | inurl:authentication'
                ]
            },
            {
                name: "SQL Errors",
                icon: "⚠️",
                description: "Detect exposed database error messages and SQL vulnerabilities",
                severity: "high",
                queries: [
                    'inurl:"error" | intitle:"exception" | intitle:"failure" | intitle:"server at" | inurl:exception | "database error" | "SQL syntax" | "undefined index" | "unhandled exception" | "stack trace" | "You have an error in your SQL syntax" | "mysql_fetch_array()" | "mysql_fetch_assoc()" | "mysql_num_rows()" | "Warning: mysql" | "Fatal error"'
                ]
            },
            {
                name: "SQL Injection",
                icon: "💉",
                description: "Find potential SQL injection vulnerable parameters and endpoints",
                severity: "high",
                queries: [
                    'inurl:id= | inurl:pid= | inurl:category= | inurl:cat= | inurl:action= | inurl:sid= | inurl:dir= | inurl:"?id=" | inurl:".php?=" | inurl:".aspx?=" | inurl:".asp?=" | inurl:".jsp?=" | inurl:"?cat=" | inurl:"?product=" | inurl:"?item=" | inurl:"?page=" | inurl:"?pid=" | inurl:"?user="'
                ]
            },
            {
                name: "Secret Keys & Tokens",
                icon: "🔑",
                description: "Discover exposed API keys, tokens, passwords and sensitive credentials",
                severity: "high",
                queries: [
                    'inurl:email= | inurl:phone= | inurl:password= | inurl:secret= | "api_key" | "apikey" | "access_token" | "secret_key" | "private_key" | "client_secret" | "aws_access_key_id" | "aws_secret_access_key" | "db_password" | "DB_PASSWORD" | filetype:env'
                ]
            },
            {
                name: "Open Redirect",
                icon: "↪️",
                description: "Identify open redirect and URL manipulation vulnerabilities",
                severity: "medium",
                queries: [
                    'inurl:url= | inurl:return= | inurl:next= | inurl:redirect= | inurl:redir= | inurl:ret= | inurl:r2= | inurl:page= inurl:& inurl:http | inurl:goto= | inurl:target= | inurl:dest= | inurl:destination= | inurl:checkout= | inurl:continue='
                ]
            },
            {
                name: "LFI (Local File Inclusion)",
                icon: "📂",
                description: "Local File Inclusion vulnerable parameters and file access points",
                severity: "high",
                queries: [
                    'inurl:include | inurl:dir | inurl:detail= | inurl:file= | inurl:folder= | inurl:inc= | inurl:locate= | inurl:doc= | inurl:conf= | inurl:".php?file=" | inurl:".asp?file=" | inurl:".aspx?file=" | inurl:path= | inurl:pg= | inurl:template='
                ]
            },
            {
                name: "XSS (Cross-Site Scripting)",
                icon: "🎭",
                description: "Cross-Site Scripting potential injection points and parameters",
                severity: "high",
                queries: [
                    'inurl:q= | inurl:s= | inurl:search= | inurl:query= | inurl:keyword= | inurl:lang= | inurl:name= | inurl:message= | inurl:comment= | inurl:feedback= | inurl:review= | inurl:data='
                ]
            },
            {
                name: "File Upload",
                icon: "📤",
                description: "File upload functionality and potential upload bypass vulnerabilities",
                severity: "high",
                queries: [
                    '"choose file" | "upload" | "browse file" | "select file" | inurl:upload | inurl:uploadfile | inurl:file_upload | inurl:imageupload | inurl:attachment | filetype:php inurl:upload'
                ]
            },
            {
                name: "Sensitive Documents",
                icon: "📄",
                description: "Exposed documents, PDFs, spreadsheets and confidential files",
                severity: "medium",
                queries: [
                    'ext:txt | ext:pdf | ext:xml | ext:xls | ext:xlsx | ext:ppt | ext:pptx | ext:doc | ext:docx intext:"confidential" | intext:"Not for Public Release" | intext:"internal use only" | intext:"do not distribute" | intext:"classified" | intext:"proprietary" | ext:csv | ext:rtf'
                ]
            },
            {
                name: "API Endpoints",
                icon: "🔌",
                description: "REST APIs, GraphQL endpoints, API documentation and schemas",
                severity: "medium",
                queries: [
                    'inurl:apidocs | inurl:api-docs | inurl:swagger | inurl:api-explorer | inurl:api | site:*/rest | site:*/v1 | site:*/v2 | site:*/v3 | inurl:graphql | inurl:api/v1 | inurl:api/v2 | filetype:json | inurl:openapi'
                ]
            },
            {
                name: "SSH Private Keys",
                icon: "🔐",
                description: "Exposed SSH keys, certificates and private cryptographic keys",
                severity: "high",
                queries: [
                    'ext:ppk | ext:pem | ext:key | intext:"BEGIN RSA PRIVATE KEY" | intext:"BEGIN DSA PRIVATE KEY" | intext:"BEGIN EC PRIVATE KEY" | intext:"BEGIN OPENSSH PRIVATE KEY" | intext:"BEGIN PRIVATE KEY" | filetype:key private'
                ]
            },
            {
                name: "Directory Listing",
                icon: "📋",
                description: "Open directory listings and exposed file system structures",
                severity: "medium",
                queries: [
                    'intitle:"index of" | "parent directory" | intext:"index of" | intitle:"directory listing" | intitle:"Index of /" | "Index of /backup" | "Index of /admin" | "Index of /password"'
                ]
            },
            {
                name: "Config Files",
                icon: "⚙️",
                description: "Configuration files, environment variables and system settings",
                severity: "high",
                queries: [
                    'inurl:conf | inurl:env | inurl:cgi | inurl:bin | inurl:etc | inurl:root | inurl:sql | inurl:backup | inurl:admin | inurl:php | filetype:conf | filetype:config | filetype:ini | filetype:yml | filetype:yaml | ext:cfg'
                ]
            },
            {
                name: "WordPress Security",
                icon: "📝",
                description: "WordPress installations, plugins, themes and known vulnerabilities",
                severity: "medium",
                queries: [
                    '"My Blog My WordPress" | "powered by WordPress" | inurl:"/xmlrpc.php" | inurl:wp-content | inurl:wp-admin | inurl:wp-login | inurl:wp-includes | filetype:sql "wp_users" | inurl:wp-config | inurl:/wp-json/wp/v2/users'
                ]
            },
            {
                name: "Exposed Databases",
                icon: "🔓",
                description: "Publicly exposed databases, backups and database dumps",
                severity: "high",
                queries: [
                    'intitle:"index of" "/db_backups/" | intitle:"index of" inurl:ftp intext:admin | intitle:"index of" "system/config" | intitle:"index of" "admin/config" | "index of" "/config/sql" | intitle:"index of" "api/admin" | intitle:"index of" "/admin/backup" | ext:sql | ext:bak | ext:dump | filetype:mdb'
                ]
            },
            {
                name: "SSRF",
                icon: "🌐",
                description: "Server-Side Request Forgery vulnerable endpoints and parameters",
                severity: "high",
                queries: [
                    'inurl:http | inurl:url= | inurl:path= | inurl:dest= | inurl:html= | inurl:data= | inurl:domain= | inurl:page= | inurl:proxy= | inurl:fetch= | inurl:download= | inurl:load='
                ]
            },
            {
                name: "Git Repositories",
                icon: "🗂️",
                description: "Exposed .git directories and version control information",
                severity: "high",
                queries: [
                    'inurl:".git" | intitle:"index of" ".git" | inurl:.git/HEAD | inurl:.git/config | inurl:.git/logs | inurl:.svn | inurl:.hg | "index of /.git" | filetype:git'
                ]
            },
            {
                name: "Backup Files",
                icon: "💾",
                description: "Backup files, archives and temporary data dumps",
                severity: "medium",
                queries: [
                    'ext:bak | ext:backup | ext:old | ext:tmp | ext:temp | ext:swp | ext:~ | inurl:backup | inurl:old | inurl:copy | filetype:zip backup | filetype:tar.gz | filetype:rar backup'
                ]
            },
            {
                name: "Database Credentials",
                icon: "🗝️",
                description: "Exposed database credentials and connection strings",
                severity: "high",
                queries: [
                    'intext:"mysql_connect" | intext:"mysqli_connect" | intext:"DB_PASSWORD" | intext:"db_password" | intext:"root@localhost" | intext:"connection string" | filetype:php "mysql_connect" | filetype:inc password'
                ]
            },
            {
                name: "Email Lists",
                icon: "📧",
                description: "Exposed email addresses and contact information",
                severity: "low",
                queries: [
                    'filetype:xls email | filetype:xlsx email | filetype:csv email | intext:"@gmail.com" | intext:"@yahoo.com" | intext:"@hotmail.com" | "email list" | "mailing list"'
                ]
            },
            {
                name: "Server Info Disclosure",
                icon: "🖥️",
                description: "Server information disclosure and phpinfo pages",
                severity: "medium",
                queries: [
                    'intitle:"phpinfo()" | inurl:phpinfo.php | intitle:"Apache Status" | intitle:"Server Status" | "server-status" | "server-info" | intitle:"IIS Usage Statistics"'
                ]
            },
            {
                name: "Webcams & IoT Devices",
                icon: "📹",
                description: "Exposed webcams, IP cameras and IoT devices",
                severity: "medium",
                queries: [
                    'inurl:"/view/viewer_index.shtml" | inurl:"/ViewerFrame?Mode=" | inurl:"/cgi-bin/viewer/video.jpg" | inurl:":8080/view.html" | intitle:"Live View / - AXIS" | inurl:/admin/index.html "dvr" | inurl:CgiStart?page='
                ]
            },
            {
                name: "Cloud Storage",
                icon: "☁️",
                description: "Misconfigured S3 buckets, Azure blobs and cloud storage",
                severity: "high",
                queries: [
                    'site:s3.amazonaws.com | site:blob.core.windows.net | site:storage.googleapis.com | inurl:s3.amazonaws.com | filetype:json inurl:s3 | "Bucket Listing" AWS | "Index of" s3'
                ]
            },
            {
                name: "Subdomain Enumeration",
                icon: "🔍",
                description: "Discover subdomains and related domain infrastructure",
                severity: "low",
                queries: [
                    'site:*.{domain} -www | site:*.*.{domain} | inurl:subdomain | site:*.{domain} intitle:index.of'
                ]
            }
        ];

        // OWASP Top-25 Parameters
        const owaspCategories = [
            {
                name: "SSRF Parameters",
                icon: "🌐",
                description: "Server-Side Request Forgery - Top 25 OWASP parameters for SSRF vulnerabilities",
                severity: "critical",
                params: [
                    "?dest=", "?redirect=", "?uri=", "?path=", "?continue=", "?url=", "?window=", 
                    "?next=", "?data=", "?reference=", "?site=", "?html=", "?val=", "?validate=", 
                    "?domain=", "?callback=", "?return=", "?page=", "?feed=", "?host=", "?port=", 
                    "?to=", "?out=", "?view=", "?dir="
                ]
            },
            {
                name: "LFI Parameters",
                icon: "📂",
                description: "Local File Inclusion - Top 25 OWASP parameters for LFI attacks",
                severity: "critical",
                params: [
                    "?cat=", "?dir=", "?action=", "?board=", "?date=", "?detail=", "?file=", 
                    "?download=", "?path=", "?folder=", "?prefix=", "?include=", "?page=", 
                    "?inc=", "?locate=", "?show=", "?doc=", "?site=", "?type=", "?view=", 
                    "?content=", "?document=", "?layout=", "?mod=", "?conf="
                ]
            },
            {
                name: "SQL Injection Parameters",
                icon: "💉",
                description: "SQL Injection - Top 25 OWASP parameters for SQLi vulnerabilities",
                severity: "critical",
                params: [
                    "?id=", "?page=", "?dir=", "?search=", "?category=", "?file=", "?class=", 
                    "?url=", "?news=", "?item=", "?menu=", "?lang=", "?name=", "?ref=", 
                    "?title=", "?view=", "?topic=", "?thread=", "?type=", "?date=", "?form=", 
                    "?join=", "?main=", "?nav=", "?region="
                ]
            },
            {
                name: "Open Redirect Parameters",
                icon: "↪️",
                description: "Open Redirect - Top 25 OWASP GET-based parameters for redirect vulnerabilities",
                severity: "high",
                params: [
                    "?next=", "?url=", "?target=", "?rurl=", "?dest=", "?destination=", 
                    "?redir=", "?redirect_url=", "?redirect_uri=", "?redirect=", "?cgi-bin/redirect.cgi?", 
                    "/out/", "/out?", "?view=", "/login?to=", "?image_url=", "?go=", "?return=", 
                    "?returnTo=", "?checkout_url=", "?continue=", "?return_path=", "?return_to=", 
                    "?callback_url=", "?success_url="
                ]
            },
            {
                name: "XSS Parameters",
                icon: "🎭",
                description: "Cross-Site Scripting - Top 25 OWASP parameters for XSS vulnerabilities",
                severity: "high",
                params: [
                    "?q=", "?s=", "?search=", "?id=", "?lang=", "?keyword=", "?query=", "?page=", 
                    "?keywords=", "?year=", "?view=", "?email=", "?type=", "?name=", "?p=", 
                    "?month=", "?image=", "?list_type=", "?url=", "?terms=", "?categoryid=", 
                    "?key=", "?login=", "?begindate=", "?enddate="
                ]
            },
            {
                name: "RCE Parameters",
                icon: "⚡",
                description: "Remote Code Execution - Top 25 OWASP GET-based parameters for RCE vulnerabilities",
                severity: "critical",
                params: [
                    "?cmd=", "?exec=", "?command=", "?execute=", "?ping=", "?query=", "?jump=", 
                    "?code=", "?reg=", "?do=", "?func=", "?arg=", "?option=", "?load=", 
                    "?process=", "?step=", "?read=", "?function=", "?req=", "?feature=", 
                    "?exe=", "?module=", "?payload=", "?run=", "?print="
                ]
            }
        ];

        // Show Notification
        function showNotification(title, message, icon = '✅') {
            const notif = document.getElementById('notification');
            const notifTitle = document.getElementById('notifTitle');
            const notifBody = document.getElementById('notifBody');
            
            notifTitle.textContent = title;
            notifBody.textContent = message;
            document.querySelector('.notification-icon').textContent = icon;
            
            notif.classList.add('show');
            
            setTimeout(() => {
                notif.classList.remove('show');
            }, 5000);
        }

        // Execute Dorkware
        function executeDorkware(dork) {
            const site = document.getElementById('target-dorkware').value.trim();
            
            if (!site) {
                showNotification('⚠️ Warning', 'Please enter a target domain first!', '⚠️');
                return;
            }

            showNotification(
                '🔍 Executing',
                `Launching ${dork.queries.length} ${dork.name} queries for ${site}...`,
                '🚀'
            );

            dork.queries.forEach((query, index) => {
                setTimeout(() => {
                    let finalQuery = query.replace(/{domain}/g, site);
                    const url = `https://www.google.com/search?q=site:${encodeURIComponent(site)} ${encodeURIComponent(finalQuery)}`;
                    window.open(url, '_blank');
                }, index * 1000);
            });

            setTimeout(() => {
                showNotification(
                    '✅ Complete',
                    `Successfully executed ${dork.queries.length} queries for ${dork.name}`,
                    '✅'
                );
            }, dork.queries.length * 1000 + 500);
        }

        // Execute OWASP
        function executeOWASP(dork) {
            const site = document.getElementById('target-owasp').value.trim();
            
            if (!site) {
                showNotification('⚠️ Warning', 'Please enter a target domain first!', '⚠️');
                return;
            }

            showNotification(
                '🔍 Scanning',
                `Testing ${dork.params.length} ${dork.name} on ${site}...`,
                '🚀'
            );

            const paramsQuery = dork.params.map(param => `inurl:${param}`).join(' | ');
            const finalQuery = `site:${site} (${paramsQuery})`;
            const url = `https://www.google.com/search?q=${encodeURIComponent(finalQuery)}`;
            
            setTimeout(() => {
                window.open(url, '_blank');
                showNotification(
                    '✅ Complete',
                    `Opened search with ${dork.params.length} ${dork.name} for ${site}`,
                    '✅'
                );
            }, 500);
        }

        // Generate Dorkware Cards
        function generateDorkwareCards() {
            const grid = document.getElementById('dorkwareGrid');
            
            dorkwareCategories.forEach(dork => {
                const card = document.createElement('div');
                card.className = 'dork-card';
                card.innerHTML = `
                    <div class="card-content">
                        <div class="card-header">
                            <div class="card-icon" aria-hidden="true">${dork.icon}</div>
                            <div class="card-title">${dork.name}</div>
                        </div>
                        <div class="card-description">${dork.description}</div>
                        <div class="card-meta">
                            <span class="query-badge"><i class="fas fa-search"></i> ${dork.queries.length} queries</span>
                            <span class="severity-badge severity-${dork.severity}">
                                <i class="fas fa-exclamation-circle"></i> ${dork.severity.toUpperCase()}
                            </span>
                        </div>
                    </div>
                `;
                
                card.addEventListener('click', () => executeDorkware(dork));
                grid.appendChild(card);
            });
        }

        // Generate OWASP Cards
        function generateOWASPCards() {
            const grid = document.getElementById('owaspGrid');
            
            owaspCategories.forEach(dork => {
                const card = document.createElement('div');
                card.className = 'dork-card';
                card.innerHTML = `
                    <div class="card-content">
                        <div class="card-header">
                            <div class="card-icon" aria-hidden="true">${dork.icon}</div>
                            <div class="card-title">${dork.name}</div>
                        </div>
                        <div class="card-description">${dork.description}</div>
                        <div class="card-meta">
                            <span class="query-badge"><i class="fas fa-search"></i> ${dork.params.length} parameters</span>
                            <span class="severity-badge severity-${dork.severity}">
                                <i class="fas fa-exclamation-circle"></i> ${dork.severity.toUpperCase()}
                            </span>
                        </div>
                    </div>
                `;
                
                card.addEventListener('click', () => executeOWASP(dork));
                grid.appendChild(card);
            });
        }

        // Initialize
        generateDorkwareCards();
        generateOWASPCards();

        const themeToggle = document.getElementById('themeToggle');
        const root = document.documentElement;

        function updateThemeLabel() {
            const label = root.dataset.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
            themeToggle.setAttribute('aria-label', label);
            themeToggle.title = label;
        }

        updateThemeLabel();
        themeToggle.addEventListener('click', () => {
            root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
            updateThemeLabel();
            try {
                localStorage.setItem('surfacehunter.theme', root.dataset.theme);
            } catch { /* The toggle still works for this page view. */ }
        });

        const navToggle = document.getElementById('navToggle');
        const navLinks = document.querySelector('.nav-links');
        const exploreMenu = document.getElementById('exploreMenu');
        const exploreButton = document.getElementById('exploreButton');

        function closeExploreMenu() {
            if (!exploreMenu || !exploreButton) return;
            exploreMenu.classList.remove('is-open');
            exploreButton.setAttribute('aria-expanded', 'false');
        }

        if (exploreMenu && exploreButton) {
            exploreButton.addEventListener('click', (event) => {
                event.stopPropagation();
                const isOpen = exploreMenu.classList.toggle('is-open');
                exploreButton.setAttribute('aria-expanded', String(isOpen));
            });

            document.addEventListener('click', (event) => {
                if (!exploreMenu.contains(event.target)) closeExploreMenu();
            });

            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape') {
                    closeExploreMenu();
                    exploreButton.focus();
                }
            });
        }

        if (navToggle && navLinks) {
            navToggle.addEventListener('click', () => {
                const isOpen = navLinks.classList.toggle('is-open');
                navToggle.setAttribute('aria-expanded', String(isOpen));
            });
            navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
                navLinks.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            }));
        }

        const currentYear = document.getElementById('currentYear');
        if (currentYear) currentYear.textContent = new Date().getFullYear();

        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            window.addEventListener('scroll', () => backToTop.classList.toggle('is-visible', window.scrollY > 500));
            backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        }

        // Enter key support
        document.getElementById('target-dorkware').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                showNotification('💡 Tip', 'Click any dork category below to start reconnaissance!', '💡');
            }
        });

        document.getElementById('target-owasp').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                showNotification('💡 Tip', 'Click any OWASP category below to start parameter scanning!', '💡');
            }
        });

        // SEO Schema Markup
        const schemaMarkup = {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Google Dorkware Pro",
            "applicationCategory": "SecurityApplication",
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
            },
            "operatingSystem": "Web Browser",
            "description": "Advanced OSINT and security research platform with 250+ Google Dorks and OWASP Top-25 parameter scanner for penetration testing and bug bounty hunting.",
            "author": {
                "@type": "Person",
                "name": "Dharmendra Kumar",
                "alternateName": ["dharmendrastm", "dharmstm", "dharmendracyberhack"],
                "url": "https://dharmstm.github.io/portfolio/",
                "sameAs": [
                    "https://www.linkedin.com/in/dharmstm/",
                    "https://github.com/dharmstm",
                    "https://x.com/dharmstm",
                    "https://www.youtube.com/@CyberWithDharm",
                    "https://medium.com/@dharmstm",
                    "https://www.facebook.com/cyberwithdharmx",
                    "https://www.instagram.com/dharmstm/"
                ]
            },
            "keywords": "google dorkware, dharmendrastm, OSINT, security research, penetration testing, bug bounty, ethical hacking, OWASP",
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "ratingCount": "150"
            }
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.text = JSON.stringify(schemaMarkup);
        document.head.appendChild(script);
