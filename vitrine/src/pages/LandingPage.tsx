import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, Clock, MapPin, Bell, Users, CheckCircle, 
  Star, Menu, X, ArrowRight, Play, Zap, Shield, Heart,
  ChevronDown, Sun, Moon
} from 'lucide-react';

const LeeloLandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [activeFAQ, setActiveFAQ] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Ultra Rapide",
      desc: "Prenez votre ticket en moins de 10 secondes",
      color: "from-yellow-400 to-orange-500"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Géolocalisation Smart",
      desc: "Trouve automatiquement les meilleures options près de vous",
      color: "from-green-400 to-teal-500"
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: "Notifications Intelligentes",
      desc: "IA qui prédit le moment parfait pour partir",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "100% Sécurisé",
      desc: "Vos données protégées avec le chiffrement militaire",
      color: "from-blue-400 to-indigo-500"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Scannez ou Cherchez",
      desc: "QR code, recherche vocale ou manuelle",
      icon: <Smartphone className="w-16 h-16" />
    },
    {
      number: "02",
      title: "Réservez Instantanément",
      desc: "Un tap, c'est réservé !",
      icon: <Zap className="w-16 h-16" />
    },
    {
      number: "03",
      title: "Vivez Votre Vie",
      desc: "On vous prévient au moment parfait",
      icon: <Heart className="w-16 h-16" />
    }
  ];

  const testimonials = [
    {
      text: "J'ai économisé 5 heures par semaine depuis que j'utilise Leelo. C'est magique !",
      author: "Sarah M.",
      role: "Entrepreneuse, Cotonou",
      rating: 5,
      avatar: "👩🏾‍💼"
    },
    {
      text: "Mes patients adorent ! Fini les salles d'attente bondées.",
      author: "Dr. Koffi A.",
      role: "Médecin, CNHU",
      rating: 5,
      avatar: "👨🏾‍⚕️"
    },
    {
      text: "Interface intuitive, même ma grand-mère l'utilise !",
      author: "Marie L.",
      role: "Étudiante, UAC",
      rating: 5,
      avatar: "👩🏾‍🎓"
    }
  ];

  const faqs = [
    {
      question: "Comment fonctionne le système de géolocalisation?",
      answer: "Notre technologie utilise le GPS de votre smartphone combiné à notre base de données des établissements partenaires pour vous proposer les options les plus pertinentes."
    },
    {
      question: "Est-ce que Leelo est disponible sur iOS et Android?",
      answer: "Oui, l'application est disponible sur les deux plateformes et vous pouvez la télécharger depuis l'App Store ou Google Play."
    },
    {
      question: "Comment les établissements s'intègrent-ils à Leelo?",
      answer: "Nous proposons une solution clé en main pour les entreprises avec un tableau de bord de gestion des files d'attente et une intégration simple à votre système existant."
    }
  ];

  const FeatureCard = ({ icon, title, desc, color, delay }) => {
    const [hovered, setHovered] = useState(false);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay * 0.1 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        className="relative overflow-hidden group"
      >
        <div className="relative z-10 h-full bg-gradient-to-br from-gray-800/50 to-gray-900/80 rounded-3xl p-8 border border-gray-700/50 hover:border-transparent transition-all duration-500">
          <motion.div
            animate={{ 
              scale: hovered ? 1.1 : 1,
              rotate: hovered ? 5 : 0
            }}
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-6`}
          >
            {icon}
          </motion.div>
          <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
          <p className="text-gray-400 leading-relaxed">{desc}</p>
        </div>
        
        <motion.div
          animate={{
            opacity: hovered ? 0.2 : 0,
            scale: hovered ? 1 : 0.8
          }}
          className={`absolute inset-0 bg-gradient-to-br ${color} rounded-3xl blur-xl -z-10`}
        />
      </motion.div>
    );
  };

  return (
    <div className={`${darkMode ? 'dark' : ''} font-sans`}>
      <div className="dark:bg-gray-900 bg-white text-gray-900 dark:text-gray-100">
        {/* Navigation */}
        <nav className={`fixed top-0 w-full transition-all duration-300 z-50 ${scrolled ? 'bg-black/80 backdrop-blur-lg py-2 shadow-xl' : 'bg-transparent py-4'}`}>
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Leelo
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['Fonctionnalités', 'Comment ça marche', 'Témoignages', 'Contact'].map((item) => (
                <a key={item} href="#" className="text-white hover:text-blue-400 transition-all duration-300 hover:scale-105">
                  {item}
                </a>
              ))}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white ml-4"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
            <button 
              className="md:hidden text-white hover:text-blue-400 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(30)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute rounded-full bg-white/10"
                  style={{
                    width: `${Math.random() * 10 + 5}px`,
                    height: `${Math.random() * 10 + 5}px`,
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animation: `float ${Math.random() * 10 + 10}s linear infinite`,
                    animationDelay: `${Math.random() * 5}s`
                  }}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight"
            >
              Fini les files d'attente
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                Bonjour la liberté !
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto font-light"
            >
              Révolutionnez votre quotidien avec Leelo. Réservez, suivez, vivez - 
              <span className="text-cyan-400 font-semibold"> tout en temps réel</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
            >
              <button className="relative overflow-hidden group px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-bold text-lg shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105">
                <span className="relative z-10 flex items-center gap-3">
                  <Play className="w-6 h-6" />
                  Télécharger Maintenant
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
              
              <button className="group px-10 py-5 bg-black/30 text-white font-bold text-lg rounded-full border-2 border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                <div className="flex items-center justify-center gap-3">
                  <Play className="w-6 h-6" />
                  Voir la démo
                </div>
              </button>
            </motion.div>

            {/* Stats with Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
            >
              {[
                { number: '50K+', label: 'Utilisateurs actifs' },
                { number: '500+', label: 'Établissements' },
                { number: '2h', label: 'Temps économisé/jour' }
              ].map((stat, i) => (
                <div key={i} className="text-center hover-lift">
                  <div className="text-4xl md:text-5xl font-black text-cyan-400 mb-2 animate-pulse">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-20"
            >
              <div className="relative mx-auto w-80 h-96 bg-gradient-to-br from-gray-800 to-black rounded-[3rem] p-2 shadow-2xl animate-float">
                <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 rounded-[2.5rem] flex items-center justify-center">
                  <div className="text-white text-center">
                    <Smartphone className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <p className="text-sm opacity-60">Interface Leelo</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-[3rem] blur-xl opacity-30 -z-10"></div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-32 px-6 bg-gradient-to-br from-gray-900 to-black">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-20"
            >
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                Pourquoi Leelo est 
                <span className="text-gradient"> révolutionnaire</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Une technologie de pointe qui transforme votre façon d'attendre
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, i) => (
                <FeatureCard 
                  key={i}
                  icon={feature.icon}
                  title={feature.title}
                  desc={feature.desc}
                  color={feature.color}
                  delay={i}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-20 bg-black">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center text-gray-400 mb-12 text-lg"
            >
              Ils nous font confiance
            </motion.h3>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, staggerChildren: 0.1 }}
              className="flex flex-wrap justify-center gap-12 items-center"
            >
              {['CNHU', 'MTN', 'Moov', 'Ecobank', 'UB', 'UAC'].map((logo, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent opacity-80 hover:opacity-100 transition-opacity"
                >
                  {logo}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-32 px-6 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-20"
            >
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                Simple comme
                <span className="text-gradient"> 1-2-3</span>
              </h2>
              <p className="text-xl text-gray-400">Trois étapes pour révolutionner votre quotidien</p>
            </motion.div>

            <div className="grid gap-12 md:grid-cols-3">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative group"
                >
                  <div className="text-center hover-lift">
                    <div className="relative inline-block mb-8">
                      <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        {step.icon}
                      </div>
                      <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black font-black text-xl">
                        {step.number}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-gray-400 text-lg">{step.desc}</p>
                  </div>
                  
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 opacity-30"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 px-6 bg-gradient-to-br from-purple-900 to-black">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-20"
            >
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                Ils adorent
                <span className="text-gradient"> Leelo</span>
              </h2>
              <p className="text-xl text-gray-400">Des milliers d'utilisateurs satisfaits</p>
            </motion.div>

            <AnimatePresence>
              <div className="grid gap-8 md:grid-cols-3">
                {testimonials.map((testimonial, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="group"
                  >
                    <div className="h-full bg-gray-900/50 rounded-3xl p-8 border border-gray-800 hover:border-purple-500/30 transition-all duration-500 relative overflow-hidden">
                      <div className="flex justify-center mb-6">
                        {[...Array(testimonial.rating)].map((_, j) => (
                          <Star key={j} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-300 text-lg mb-6 italic leading-relaxed">
                        "{testimonial.text}"
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="text-4xl">{testimonial.avatar}</div>
                        <div>
                          <p className="font-bold text-white">{testimonial.author}</p>
                          <p className="text-gray-400 text-sm">{testimonial.role}</p>
                        </div>
                      </div>
                      <div className="absolute -top-10 -left-10 text-9xl text-white/5 group-hover:text-purple-500/10 transition-colors duration-500">
                        "
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-32 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-4xl mx-auto px-6">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-black text-white mb-16 text-center"
            >
              Questions fréquentes
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              {faqs.map((faq, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFAQ(activeFAQ === i ? null : i)}
                    className={`w-full flex justify-between items-center p-6 text-left rounded-xl transition-all ${activeFAQ === i ? 'bg-gray-800/50' : 'bg-gray-900 hover:bg-gray-800/30'}`}
                  >
                    <h3 className="text-lg font-medium text-white">{faq.question}</h3>
                    <ChevronDown className={`w-5 h-5 transform transition-transform ${activeFAQ === i ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: activeFAQ === i ? 'auto' : 0,
                      opacity: activeFAQ === i ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="px-6 overflow-hidden"
                  >
                    <p className="pb-6 text-gray-400">{faq.answer}</p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-6xl font-black text-white mb-8"
            >
              Prêt à transformer
              <span className="block">votre quotidien ?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto"
            >
              Rejoignez les milliers d'utilisateurs qui ont déjà dit adieu aux files d'attente
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <button className="group relative overflow-hidden px-12 py-6 bg-white text-blue-600 font-black text-xl rounded-full shadow-2xl hover:shadow-white/50 transition-all duration-300 hover:scale-105">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <Smartphone className="w-6 h-6" />
                  Télécharger Leelo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
              
              <button className="group px-12 py-6 bg-black/30 text-white font-bold text-xl rounded-full border-2 border-white/30 hover:border-white/60 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                Voir la démo
              </button>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black text-white py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid gap-8 md:grid-cols-4 mb-12"
            >
              <div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
                  Leelo
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Révolutionnez votre façon d'attendre avec l'app la plus intelligente du Bénin.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-blue-400">Application</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Télécharger</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Fonctionnalités</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-blue-400">Entreprises</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Leelo Pro</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Tarifs</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-blue-400">Suivez-nous</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                    f
                  </a>
                  <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors">
                    i
                  </a>
                  <a href="#" className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-300 transition-colors">
                    t
                  </a>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-t border-gray-800 pt-8 text-center"
            >
              <p className="text-gray-400">© 2025 Leelo. Tous droits réservés. Fait avec ❤️ au Bénin</p>
            </motion.div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LeeloLandingPage;