// ===== FRONTEND (React + Tailwind + Framer Motion) =====
setStatus({ type: "error", message: err.message });
}
};


return (
<div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900">
<header className="max-w-6xl mx-auto px-6 py-8 flex justify-between items-center">
<h1 className="text-2xl font-bold">Your Name</h1>
<nav className="flex gap-4 text-gray-700">
<a href="#about" className="hover:underline">About</a>
<a href="#projects" className="hover:underline">Projects</a>
<a href="#contact" className="hover:underline">Contact</a>
</nav>
</header>


<main className="max-w-6xl mx-auto px-6 pb-16">
<section className="mt-10 grid md:grid-cols-2 gap-10 items-center">
<motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
<h2 className="text-4xl font-extrabold">I'm Your Name — Full Stack Developer</h2>
<p className="mt-4 text-gray-600 leading-relaxed">
I build responsive, scalable, and modern web applications using React and Node.js.
</p>
<div className="mt-6 flex gap-3">
<a href="#projects" className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow">View Projects</a>
<a href="#contact" className="border px-4 py-2 rounded-lg">Contact</a>
</div>
</motion.div>


<motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
<img src="/portfolio-illustration.svg" alt="Portfolio" className="rounded-xl shadow-lg" />
</motion.div>
</section>


<section id="projects" className="mt-20">
<h3 className="text-2xl font-bold">Projects</h3>
<div className="grid md:grid-cols-2 gap-6 mt-6">
{[1, 2].map((i) => (
<div key={i} className="bg-white p-6 rounded-xl shadow border">
<h4 className="font-semibold">Project {i}</h4>
<p className="text-gray-600 mt-2">Description of project {i} using React and Node.js.</p>
<div className="mt-4 flex gap-3">
<a href="#" className="flex items-center gap-1 text-sm"><Github size={14}/>Repo</a>
<a href="#" className="flex items-center gap-1 text-sm"><ExternalLink size={14}/>Live</a>
</div>
</div>
))}
</div>
</section>


<section id="contact" className="mt-20">
<h3 className="text-2xl font-bold">Contact Me</h3>
<form onSubmit={handleSubmit} className="mt-6 max-w-lg grid gap-4">
<input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="p-3 border rounded" />
<input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="p-3 border rounded" />
<textarea name="message" rows="5" placeholder="Message" value={form.message} onChange={handleChange} className="p-3 border rounded" />
<button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Send</button>
{status && <p className={`text-sm ${status.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{status.message}</p>}
</form>
</section>


<footer className="mt-20 border-t pt-6 text-gray-600 text-sm flex justify-between">
<p>© {new Date().getFullYear()} Your Name</p>
<div className="flex gap-4">
<a href="#"><Github size={16}/></a>
<a href="#"><Linkedin size={16}/></a>
<a href="mailto:you@example.com"><Mail size={16}/></a>
</div>
</footer>
</main>
</div>
);
}