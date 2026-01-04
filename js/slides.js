// ============================================
// SLIDE CONTENT - 30 Slides
// ============================================

const slides = [
    // ==========================================
    // SECTION 1: INTRO (Slides 0-2)
    // ==========================================
    {
        type: 'title-slide',
        html: `
            <img src="images/hero/rocket-launch.png" alt="Rocket Launch" class="slide-image medium centered" style="margin-bottom: 1rem;">
            <h1>🚀 From Idea to Launch<br>with Vibe Coding</h1>
            <p class="subtitle">Build real products in minutes using AI-powered development</p>
        `
    },
    {
        type: 'section-intro',
        html: `
            <p class="section-number">Introduction</p>
            <h2>What You'll Learn Today</h2>
            <p>Master the art of building products with AI — from concept to deployment.</p>
        `
    },
    {
        html: `
            <h2>Workshop Overview</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <span class="icon">💡</span>
                    <h4>Idea to Product</h4>
                    <p>Concept validation</p>
                </div>
                <div class="feature-card">
                    <span class="icon">🎯</span>
                    <h4>Prompting</h4>
                    <p>AI communication</p>
                </div>
                <div class="feature-card">
                    <span class="icon">📄</span>
                    <h4>Building Pages</h4>
                    <p>Structure & layout</p>
                </div>
                <div class="feature-card">
                    <span class="icon">👥</span>
                    <h4>User Types</h4>
                    <p>Define audiences</p>
                </div>
                <div class="feature-card">
                    <span class="icon">⚡</span>
                    <h4>Features</h4>
                    <p>Core functionality</p>
                </div>
                <div class="feature-card">
                    <span class="icon">🚀</span>
                    <h4>Launch</h4>
                    <p>Go live today</p>
                </div>
            </div>
            <a  target="_blank" href="details/intro.html" class="details-link">📖 Full Introduction →</a>
        `
    },

    // ==========================================
    // SECTION 2: VIBE CODING (Slides 3-5)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <div class="image-with-text">
                <img src="images/sections/vibe-coding.png" alt="Vibe Coding" class="slide-image medium">
                <div class="text-content">
                    <p class="section-number">Section 01</p>
                    <h2>What is Vibe Coding?</h2>
                    <p>A revolutionary approach to software development using natural language and AI.</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>The Vibe Coding Philosophy</h2>
            <p>Describe what you want in natural language — AI builds it.</p>
            
            <div class="two-columns">
                <div>
                    <h3>Traditional Coding</h3>
                    <ul class="compact">
                        <li>Learn syntax & frameworks</li>
                        <li>Write every line manually</li>
                        <li>Debug for hours</li>
                        <li>Weeks to launch</li>
                    </ul>
                </div>
                <div>
                    <h3>Vibe Coding</h3>
                    <ul class="compact">
                        <li>Describe in plain English</li>
                        <li>AI generates code</li>
                        <li>Iterate with feedback</li>
                        <li>Launch in hours</li>
                    </ul>
                </div>
            </div>
            
            <div class="highlight-box success">
                <strong>Key Insight:</strong> Focus on WHAT you want, not HOW to code it.
            </div>
        `
    },
    {
        html: `
            <h2>Core Principles</h2>
            <ul>
                <li><strong>Describe & Iterate</strong> — Start with natural language, refine as you go</li>
                <li><strong>Embrace Imperfection</strong> — First versions don't need to be perfect</li>
                <li><strong>Stay Agile</strong> — Small changes, frequent testing</li>
                <li><strong>Think Product</strong> — Focus on user value, not code elegance</li>
            </ul>
            
            <div class="highlight-box">
                <strong>Mindset Shift:</strong> You're a product creator, not just a coder. AI handles implementation.
            </div>
        `
    },

    // ==========================================
    // SECTION 3: IDEA TO PRODUCT (Slides 6-7)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <div class="image-with-text">
                <img src="images/sections/idea-lightbulb.png" alt="Idea to Product" class="slide-image medium">
                <div class="text-content">
                    <p class="section-number">Section 02</p>
                    <h2>From Idea to Product</h2>
                    <p>Transform concepts into working products with structured thinking.</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>The Product Canvas</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <span class="icon">🎯</span>
                    <h4>Problem</h4>
                    <p>What pain are you solving?</p>
                </div>
                <div class="feature-card">
                    <span class="icon">👥</span>
                    <h4>Audience</h4>
                    <p>Who needs this solution?</p>
                </div>
                <div class="feature-card">
                    <span class="icon">💡</span>
                    <h4>Solution</h4>
                    <p>How do you solve it?</p>
                </div>
                <div class="feature-card">
                    <span class="icon">✨</span>
                    <h4>Unique Value</h4>
                    <p>Why choose you?</p>
                </div>
            </div>
            
            <div class="highlight-box success">
                <strong>Pro Tip:</strong> Answer these 4 questions before writing any prompts!
            </div>
            <a  target="_blank" href="details/idea-to-product.html" class="details-link">📖 Idea to Product Guide →</a>
        `
    },

    // ==========================================
    // SECTION 4: PROMPTING (Slides 8-11)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <div class="image-with-text">
                <img src="images/sections/prompting-chat.svg" alt="Prompting Chat" class="slide-image medium">
                <div class="text-content">
                    <p class="section-number">Section 03</p>
                    <h2>The Art of Prompting</h2>
                    <p>Master communication with AI to get exactly what you want.</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>Prompt Structure</h2>
            <p>Every great prompt has these components:</p>
            
            <div class="two-columns">
                <div>
                    <h3>Essential Elements</h3>
                    <ul class="compact">
                        <li><strong>Context</strong> — What exists</li>
                        <li><strong>Task</strong> — What to build</li>
                        <li><strong>Constraints</strong> — Limitations</li>
                        <li><strong>Output</strong> — Expected result</li>
                    </ul>
                </div>
                <div>
                    <div class="code-block">"Create a login page with:
- Email and password fields
- 'Remember me' checkbox
- 'Forgot password' link
- Modern dark theme
- Form validation"</div>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>Bad vs Good Prompts</h2>
            <div class="two-columns">
                <div>
                    <div class="highlight-box danger">
                        <strong>❌ Bad Prompt</strong><br>
                        "Make me a website"
                    </div>
                    <p class="text-sm text-muted">Too vague, no context, no specifics</p>
                </div>
                <div>
                    <div class="highlight-box success">
                        <strong>✅ Good Prompt</strong><br>
                        "Create a landing page for a SaaS product that helps freelancers track invoices. Include a hero section with headline, features grid with 3 cards, pricing table, and testimonials. Use a modern blue-purple gradient theme."
                    </div>
                </div>
            </div>
            <a  target="_blank" href="details/prompting.html" class="details-link">📖 Complete Prompting Guide →</a>
        `
    },
    {
        html: `
            <h2>Iteration Prompts</h2>
            <p>How to refine results through follow-up prompts:</p>
            
            <div class="highlight-box">
                <strong>Style Changes:</strong> "Make the buttons more rounded and add subtle shadows"
            </div>
            <div class="highlight-box">
                <strong>Layout Fixes:</strong> "Move the nav to the left sidebar instead of top"
            </div>
            <div class="highlight-box">
                <strong>Add Features:</strong> "Add a dark mode toggle in the header"
            </div>
            <div class="highlight-box">
                <strong>Fix Issues:</strong> "The form isn't submitting — add proper event handling"
            </div>
        `
    },

    // ==========================================
    // SECTION 5: PAGES (Slides 12-13)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <div class="image-with-text">
                <img src="images/sections/pages-wireframe.png" alt="Pages Wireframe" class="slide-image medium">
                <div class="text-content">
                    <p class="section-number">Section 04</p>
                    <h2>Building Pages</h2>
                    <p>Structure your app with well-organized pages and navigation.</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>Essential Page Types</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <span class="icon">🏠</span>
                    <h4>Landing Page</h4>
                    <p>First impression</p>
                </div>
                <div class="feature-card">
                    <span class="icon">📊</span>
                    <h4>Dashboard</h4>
                    <p>Main user view</p>
                </div>
                <div class="feature-card">
                    <span class="icon">👤</span>
                    <h4>Auth Pages</h4>
                    <p>Login & signup</p>
                </div>
                <div class="feature-card">
                    <span class="icon">⚙️</span>
                    <h4>Settings</h4>
                    <p>User preferences</p>
                </div>
                <div class="feature-card">
                    <span class="icon">📝</span>
                    <h4>Content</h4>
                    <p>Info & forms</p>
                </div>
                <div class="feature-card">
                    <span class="icon">💬</span>
                    <h4>Feedback</h4>
                    <p>Success & error</p>
                </div>
            </div>
            <a  target="_blank" href="details/pages.html" class="details-link">📖 Page Design Patterns →</a>
        `
    },

    // ==========================================
    // SECTION 6: USER TYPES (Slides 14-15)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <div class="image-with-text">
                <img src="images/sections/users-personas.png" alt="User Personas" class="slide-image medium">
                <div class="text-content">
                    <p class="section-number">Section 05</p>
                    <h2>User Types & Journeys</h2>
                    <p>Design for different audiences and their unique needs.</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>Defining User Types</h2>
            <div class="two-columns">
                <div>
                    <h3>Common Roles</h3>
                    <ul class="compact">
                        <li><strong>Visitor</strong> — Not logged in</li>
                        <li><strong>Free User</strong> — Basic access</li>
                        <li><strong>Pro User</strong> — Premium features</li>
                        <li><strong>Admin</strong> — Full control</li>
                    </ul>
                </div>
                <div>
                    <h3>For Each User, Define:</h3>
                    <ul class="compact">
                        <li>What pages they see</li>
                        <li>What actions they take</li>
                        <li>Their primary goal</li>
                        <li>Pain points to solve</li>
                    </ul>
                </div>
            </div>
            
            <div class="highlight-box success">
                <strong>Exercise:</strong> List 3 user types for your product and their key journey.
            </div>
            <a  target="_blank" href="details/users.html" class="details-link">📖 User Type Templates →</a>
        `
    },

    // ==========================================
    // SECTION 7: FEATURES (Slides 16-18)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <div class="image-with-text">
                <img src="images/sections/features-dashboard.png" alt="Features Dashboard" class="slide-image medium">
                <div class="text-content">
                    <p class="section-number">Section 06</p>
                    <h2>Building Features</h2>
                    <p>Prioritize and implement features that matter most.</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>Feature Prioritization</h2>
            <div class="two-columns">
                <div>
                    <div class="highlight-box success">
                        <strong>Must Have (MVP)</strong><br>
                        Core functionality users need
                    </div>
                    <div class="highlight-box warning">
                        <strong>Should Have</strong><br>
                        Important but not critical
                    </div>
                </div>
                <div>
                    <div class="highlight-box">
                        <strong>Could Have</strong><br>
                        Nice additions for later
                    </div>
                    <div class="highlight-box danger">
                        <strong>Won't Have (Yet)</strong><br>
                        Future roadmap items
                    </div>
                </div>
            </div>
            <p class="text-sm mt-md">Focus on Must Haves first. Ship, then iterate.</p>
        `
    },
    {
        html: `
            <h2>Common Feature Patterns</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <span class="icon">🔐</span>
                    <h4>Authentication</h4>
                    <p>Login, signup, reset</p>
                </div>
                <div class="feature-card">
                    <span class="icon">📝</span>
                    <h4>CRUD</h4>
                    <p>Create, read, update, delete</p>
                </div>
                <div class="feature-card">
                    <span class="icon">🔍</span>
                    <h4>Search</h4>
                    <p>Filter & find content</p>
                </div>
                <div class="feature-card">
                    <span class="icon">💳</span>
                    <h4>Payments</h4>
                    <p>Checkout & subscriptions</p>
                </div>
                <div class="feature-card">
                    <span class="icon">📧</span>
                    <h4>Notifications</h4>
                    <p>Email & in-app alerts</p>
                </div>
                <div class="feature-card">
                    <span class="icon">📊</span>
                    <h4>Analytics</h4>
                    <p>Track user behavior</p>
                </div>
            </div>
            <a  target="_blank" href="details/features.html" class="details-link">📖 Feature Implementation →</a>
        `
    },

    // ==========================================
    // SECTION 8: FULL PROMPT EXAMPLE (Slides 19-21)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <p class="section-number">Section 07</p>
            <h2>Complete Prompt Example</h2>
            <p>See how all the elements come together in a production-ready prompt.</p>
        `
    },
    {
        html: `
            <h2>📋 Full Prompt Structure</h2>
            <p>A complete prompt includes all requirements in one clear message:</p>
            
            <div class="feature-grid">
                <div class="feature-card">
                    <span class="icon">🎯</span>
                    <h4>1. Project Overview</h4>
                    <p>What you're building</p>
                </div>
                <div class="feature-card">
                    <span class="icon">👥</span>
                    <h4>2. User Types</h4>
                    <p>Who will use it</p>
                </div>
                <div class="feature-card">
                    <span class="icon">📄</span>
                    <h4>3. Pages</h4>
                    <p>All screens needed</p>
                </div>
                <div class="feature-card">
                    <span class="icon">⚡</span>
                    <h4>4. Features</h4>
                    <p>Core functionality</p>
                </div>
                <div class="feature-card">
                    <span class="icon">🎨</span>
                    <h4>5. Design</h4>
                    <p>Style & branding</p>
                </div>
                <div class="feature-card">
                    <span class="icon">🔧</span>
                    <h4>6. Tech Stack</h4>
                    <p>Technologies to use</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>📝 Full Prompt Example: TaskFlow App</h2>
            <div class="code-block" style="font-size: 0.68rem; line-height: 1.5; max-height: 380px; overflow-y: auto;">Build a task management web app called "TaskFlow" for freelancers.

<strong>USER TYPES:</strong> Guest (landing only) • Free User (10 tasks) • Pro User (unlimited + analytics)

<strong>PAGES:</strong> Landing (hero, features, pricing) • Login/Signup (email + Google) • Dashboard (task list + sidebar) • Task modal (edit form) • Settings (profile)

<strong>FEATURES:</strong> CRUD tasks • Drag-and-drop reorder • Labels with colors • Due dates + calendar • Search & filter • Dark/light mode

<strong>DESIGN:</strong> Dark theme default • Purple (#667eea) accent • Inter font • Rounded corners • Smooth animations

<strong>TECH:</strong> React + TypeScript • Tailwind CSS • Supabase (auth + DB) • Vercel deploy

<strong>PRIORITY:</strong> MVP: Auth + Dashboard + CRUD → Then: Labels, drag-drop, analytics</div>
            
            <div class="highlight-box success">
                <strong>💡 Pro Tip:</strong> Copy this structure as a template for your own projects!
            </div>
        `
    },

    // ==========================================
    // SECTION 9: ITERATION (Slides 21-22)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <div class="image-with-text">
                <img src="images/sections/iteration-cycle.png" alt="Iteration Cycle" class="slide-image medium">
                <div class="text-content">
                    <p class="section-number">Section 08</p>
                    <h2>Iteration & Refinement</h2>
                    <p>Improve through rapid cycles of feedback and updates.</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>The Iteration Loop</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <span class="icon">🎨</span>
                    <h4>1. Build</h4>
                    <p>Create initial version</p>
                </div>
                <div class="feature-card">
                    <span class="icon">👀</span>
                    <h4>2. Review</h4>
                    <p>Test & identify issues</p>
                </div>
                <div class="feature-card">
                    <span class="icon">💬</span>
                    <h4>3. Prompt</h4>
                    <p>Request specific changes</p>
                </div>
                <div class="feature-card">
                    <span class="icon">🔄</span>
                    <h4>4. Repeat</h4>
                    <p>Until it's right</p>
                </div>
            </div>
            
            <div class="highlight-box success">
                <strong>Golden Rule:</strong> Small, focused changes beat large rewrites.
            </div>
            <a  target="_blank" href="details/iteration.html" class="details-link">📖 Iteration Best Practices →</a>
        `
    },

    // ==========================================
    // SECTION 9: TOOLS (Slides 21-24)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <p class="section-number">Section 09</p>
            <h2>The AI Toolkit</h2>
            <p>Essential tools for building with AI assistance.</p>
            <div class="image-row" style="margin-top: 1.5rem;">
                <img src="images/tools/lovable.png" alt="Lovable" class="tool-logo">
                <img src="images/tools/cursor.png" alt="Cursor" class="tool-logo">
                <img src="images/tools/chat-gpt.png" alt="ChatGPT" class="tool-logo">
                <img src="images/tools/claude.png" alt="Claude" class="tool-logo">
                <img src="images/tools/vercel.svg" alt="Vercel" class="tool-logo">
                <img src="images/tools/supabase.png" alt="Supabase" class="tool-logo">
            </div>
        `
    },
    {
        html: `
            <h2>Primary Building Tools</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <img src="images/tools/lovable.png" alt="Lovable" class="tool-logo large">
                    <h4>Lovable</h4>
                    <p>Full-stack from prompts</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/replit.png" alt="Replit" class="tool-logo large">
                    <h4>Replit</h4>
                    <p>Cloud IDE + AI</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/v0.webp" alt="V0" class="tool-logo large">
                    <h4>V0</h4>
                    <p>UI from descriptions</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/cursor.png" alt="Cursor" class="tool-logo large">
                    <h4>Cursor</h4>
                    <p>AI-first editor</p>
                </div>
            </div>
            <a  target="_blank" href="details/tools.html" class="details-link">📖 Complete Tool Guide →</a>
        `
    },
    {
        html: `
            <h2>AI Assistants</h2>
            <div class="two-columns">
                <div>
                    <h3>Coding Assistants</h3>
                    <div class="image-row" style="justify-content: flex-start; margin: 0.5rem 0;">
                        <img src="images/tools/cursor.png" alt="Cursor" class="tool-logo">
                        <img src="images/tools/copilot.png" alt="Copilot" class="tool-logo">
                    </div>
                    <ul class="compact">
                        <li><strong>Cursor</strong> — AI-first editor</li>
                        <li><strong>Copilot</strong> — GitHub's assistant</li>
                    </ul>
                </div>
                <div>
                    <h3>General AI</h3>
                    <div class="image-row" style="justify-content: flex-start; margin: 0.5rem 0;">
                        <img src="images/tools/chat-gpt.png" alt="ChatGPT" class="tool-logo">
                        <img src="images/tools/claude.png" alt="Claude" class="tool-logo">
                    </div>
                    <ul class="compact">
                        <li><strong>ChatGPT</strong> — Planning & code</li>
                        <li><strong>Claude</strong> — Complex reasoning</li>
                    </ul>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>Supporting Tools</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <img src="images/tools/supabase.png" alt="Supabase" class="tool-logo large">
                    <h4>Supabase</h4>
                    <p>Database & auth</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/vercel.svg" alt="Vercel" class="tool-logo large">
                    <h4>Vercel</h4>
                    <p>Deploy frontend</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/Railway.svg" alt="Railway" class="tool-logo large">
                    <h4>Railway</h4>
                    <p>Backend hosting</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/Netlify.png" alt="Netlify" class="tool-logo large">
                    <h4>Netlify</h4>
                    <p>Static sites</p>
                </div>
            </div>
            <a  target="_blank" href="details/tech-requirements.html" class="details-link">📖 Tech Requirements →</a>
        `
    },

    // ==========================================
    // SECTION 10: LAUNCH (Slides 25-29)
    // ==========================================
    {
        type: 'section-intro',
        html: `
            <div class="image-with-text">
                <img src="images/hero/rocket-launch.png" alt="Launch" class="slide-image medium">
                <div class="text-content">
                    <p class="section-number">Section 10</p>
                    <h2>Launch Your Product</h2>
                    <p>Take your creation from development to production.</p>
                </div>
            </div>
        `
    },
    {
        html: `
            <h2>Pre-Launch Checklist</h2>
            <div class="two-columns">
                <div>
                    <h3>Functional</h3>
                    <ul class="compact">
                        <li>✅ Core features working</li>
                        <li>✅ Auth flow complete</li>
                        <li>✅ Forms validate input</li>
                        <li>✅ Error handling exists</li>
                    </ul>
                </div>
                <div>
                    <h3>Quality</h3>
                    <ul class="compact">
                        <li>✅ Mobile responsive</li>
                        <li>✅ Pages load fast</li>
                        <li>✅ No broken links</li>
                        <li>✅ Clear CTAs</li>
                    </ul>
                </div>
            </div>
            <a  target="_blank" href="details/launch.html" class="details-link">📖 Launch Checklist →</a>
        `
    },
    {
        html: `
            <h2>Deployment Options</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <img src="images/tools/vercel.svg" alt="Vercel" class="tool-logo large">
                    <h4>Vercel</h4>
                    <p>Best for Next.js</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/Netlify.png" alt="Netlify" class="tool-logo large">
                    <h4>Netlify</h4>
                    <p>Static & functions</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/Railway.svg" alt="Railway" class="tool-logo large">
                    <h4>Railway</h4>
                    <p>Full-stack apps</p>
                </div>
                <div class="feature-card">
                    <img src="images/tools/supabase.png" alt="Supabase" class="tool-logo large">
                    <h4>Supabase</h4>
                    <p>Database hosting</p>
                </div>
            </div>
            
            <div class="highlight-box success">
                <strong>Quick Win:</strong> Most AI tools deploy with one click!
            </div>
        `
    },
    {
        html: `
            <h2>Post-Launch Actions</h2>
            <ul>
                <li><strong>Monitor Analytics</strong> — Track user behavior and issues</li>
                <li><strong>Collect Feedback</strong> — Add feedback forms or chat</li>
                <li><strong>Iterate Fast</strong> — Fix issues within hours, not weeks</li>
                <li><strong>Share Publicly</strong> — Post on social, Product Hunt, communities</li>
            </ul>
            
            <div class="highlight-box warning">
                <strong>Remember:</strong> Launching is the beginning, not the end!
            </div>
        `
    },
    {
        type: 'title-slide',
        html: `
            <h1>🎉 Now Go Build!</h1>
            <p class="subtitle">You have everything you need to create your first product</p>
        `
    }
];

// Export for use in navigation
window.slidesData = slides;
