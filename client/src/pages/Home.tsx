/**
 * Design Philosophy: Digital Modernism with Soft Tech Aesthetic
 * - Soft orange/peach palette (hsl(25, 95%, 65%)) for warmth
 * - Asymmetric layouts with diagonal transitions
 * - Interactive storytelling through demos
 * - Smooth animations with natural easing
 */

import { useState, useEffect } from 'react';
import { Download, CheckCircle2, Copy, MousePointerClick, Sparkles } from 'lucide-react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50/30 to-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full text-orange-600 text-sm font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Now v1.0.2 - Fixed & Improved</span>
            </div>
            
            <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Capture Scrolling
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                Frame by Frame
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              ScreenGrabber is a Chrome extension that captures scrolling screenshots automatically. 
              Select a region, scroll through content, and watch frames appear in your sidebar—ready to copy with annotations.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#download"
                className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Download className="w-5 h-5" />
                Download Extension
              </a>
              
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                See What's New
              </a>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-gray-900">v1.0.2</div>
                <div className="text-sm text-gray-600">Latest Version</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold text-gray-900">Free</div>
                <div className="text-sm text-gray-600">Open Source</div>
              </div>
            </div>
          </div>
          
          {/* Right: Hero Image */}
          <div 
            className="relative animate-fade-in-up animation-delay-200"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/cOwpOPaPWLdMkZwWzxUXj5/sandbox/tKFj0Lsy9VolUdOziyqivE-img-1_1770147429000_na1fn_aGVyby1zY3JlZW5zaG90LWRlbW8.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvY093cE9QYVBXTGRNa1p3V3p4VVhqNS9zYW5kYm94L3RLRmowTHN5OVZvbFVkT3ppeXFpdkUtaW1nLTFfMTc3MDE0NzQyOTAwMF9uYTFmbl9hR1Z5YnkxelkzSmxaVzV6YUc5MExXUmxiVzgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GJOB0uOBzkvethKA4OR86PQtWEaj4iPZBqRn-hjwOxJme7JBGVeV7HY4PJX0xctsi196L3loBwBXVfXfnzjpgC7ym1bKENlN1Y7ih85ZzbBwDxeWLMRAoR4woPPqrw-o4W7yaAquZDhmeKJ0NeWoOEIerNbG1JruZNNYD3Qk9XQ2oZRgJHGRUU0pTgv~mn5-JLj8J5TSiVZ45h0ZskXx0imbm0xfQ0Z3~~E6XjD3xOsxkNHlRiIfwKCS-axgWPY6MxzdNv~h7gjWJuiWhTUe4aTfLJwXqqi0PiXUb8ap2IxjPiZx3oP3YOhFWefBJgyD0rImhjjYQUiWGIh6Y742-Q__"
                alt="ScreenGrabber Demo"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent"></div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 animate-float">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Fixed in v1.0.2</div>
                  <div className="text-xs text-gray-600">Stable capture region</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-orange-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* What's New Section */}
      <section id="features" className="py-24 px-6 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50/50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-semibold mb-4">
              <CheckCircle2 className="w-4 h-4" />
              <span>Fixed in v1.0.2</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              What's Been Fixed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We listened to your feedback and fixed the two major issues
            </p>
          </div>
          
          {/* Before/After Comparison */}
          <div className="mb-20">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/cOwpOPaPWLdMkZwWzxUXj5/sandbox/tKFj0Lsy9VolUdOziyqivE-img-4_1770147430000_na1fn_ZGVtby1iZWZvcmUtYWZ0ZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvY093cE9QYVBXTGRNa1p3V3p4VVhqNS9zYW5kYm94L3RLRmowTHN5OVZvbFVkT3ppeXFpdkUtaW1nLTRfMTc3MDE0NzQzMDAwMF9uYTFmbl9aR1Z0YnkxaVpXWnZjbVV0WVdaMFpYSS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=e56XOYwqa2Dpi7BbpXKOLfbmwjt99hkEfBw9~s9AkZDHg6jc5wA-QDWkzGOCjIbwVP~i8nho1ABG-bGl32-5a4jpnvwJ6DRxuBcP6AgaWuxD63BB1LugwGCyEBisiQp3Q0dux5jPuCzP2y7uTUqViVbttcKsXYrkmRwPj-ELcFNdLbg~1VUrgpZLppObk36Q7911tgXxybarIJF3hasvCQeL6tzXLnW5pzeolkCafyyNZlgjvLBqE0fVVJVGy7hMUD4NzW6M79gVOp0yUxBGXvh9hNT~tCCNcbqsgog3bUvwzygiIKQ9GYwKNkYKg3khZkNcCJqZNiPj8iyZgqff9A__"
              alt="Before and After Comparison"
              className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
            />
          </div>
          
          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Fix 1: Capture Region */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                <MousePointerClick className="w-8 h-8 text-orange-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Fixed Capture Region
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                The capture region now stays perfectly fixed on your screen while you scroll. 
                No more moving frames—every screenshot captures exactly the same area.
              </p>
              
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/cOwpOPaPWLdMkZwWzxUXj5/sandbox/tKFj0Lsy9VolUdOziyqivE-img-2_1770147428000_na1fn_ZmVhdHVyZS1maXhlZC1yZWdpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvY093cE9QYVBXTGRNa1p3V3p4VVhqNS9zYW5kYm94L3RLRmowTHN5OVZvbFVkT3ppeXFpdkUtaW1nLTJfMTc3MDE0NzQyODAwMF9uYTFmbl9abVZoZEhWeVpTMW1hWGhsWkMxeVpXZHBiMjQucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=pRGtKOvPW1buQXrvUSmfekWFIvZXV2zvQUAD8wffsdgd2WK7K4Jz1wTqv-tKXS8skG2BAubfWrcQmgvoxMnukyPvINtosuBDsOuq1HG9qetwQSaz~MXiJR~gH-94GmPkuKI5Y4oOXDBotoV2-jA77NYQsKmENCjSJKsfqJFq3jznVYLeESFtHMaGbPualtEST09pxj78xi64GVRQIzajCeTVsKAnwGVVsM~ep30aK60vhvBHa-QgVWLPuFD-ODuZakWbfeXMzFR4YoTcBFXwPPd5VhSfkGLqgp~lKqkGIfsNj7tXWKgssE98h-LjjOirKb7~FKIqpb0GqdIMx4ImRA__"
                alt="Fixed Region Feature"
                className="w-full rounded-xl"
              />
              
              <div className="mt-6 flex items-center gap-2 text-green-600 font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Fixed in v1.0.2</span>
              </div>
            </div>
            
            {/* Fix 2: Copy All */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                <Copy className="w-8 h-8 text-orange-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Improved Copy Function
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                "Copy All" now properly copies images with annotations as rich HTML. 
                Paste directly into ChatGPT, Claude, Word, or any rich text editor.
              </p>
              
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/cOwpOPaPWLdMkZwWzxUXj5/sandbox/tKFj0Lsy9VolUdOziyqivE-img-3_1770147432000_na1fn_ZmVhdHVyZS1jb3B5LWFsbA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvY093cE9QYVBXTGRNa1p3V3p4VVhqNS9zYW5kYm94L3RLRmowTHN5OVZvbFVkT3ppeXFpdkUtaW1nLTNfMTc3MDE0NzQzMjAwMF9uYTFmbl9abVZoZEhWeVpTMWpiM0I1TFdGc2JBLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=KVe93ME6zbaOrKB0iDd5U7LkpIBnZcjGLbsfuNPgHeIKt6lvnUzteIPuSx-P3UU8455jVBG9l6YJOJF9oSvpWhUjSy6erEFbSGZx5-ssXZ8cmE9~nxSlpuT~U7vLsAQH0w7dcIl0KYYIL0MS11Zh1vdkGhlKr5cRs5NnijquhjXlvvPzWQ7b2XRoXXsYETDph0dgyBFH1HQOl2MYaj0uC7ayU5GhqZT6SQj7-JRgVhKPNat5PVx8NrWzFCaOrhHgDx92SFTyDAqtEUkDULbopNPzgxoFbsEA5Xzk4-N05mJ4ZAZHBnB4K2xjZvTwKnFwDeDbny11shpxOysPKDK1BQ__"
                alt="Copy All Feature"
                className="w-full rounded-xl"
              />
              
              <div className="mt-6 flex items-center gap-2 text-green-600 font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Fixed in v1.0.2</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-orange-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Three simple steps to capture scrolling content
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Select Region',
                description: 'Click the extension icon and draw a selection box around the content you want to capture'
              },
              {
                step: '2',
                title: 'Scroll & Capture',
                description: 'Scroll through your content. Frames are automatically captured every 300px'
              },
              {
                step: '3',
                title: 'Copy & Share',
                description: 'Add annotations and copy all frames at once. Paste into AI chats or documents'
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
                  {item.step}
                </div>
                
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-24 px-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/cOwpOPaPWLdMkZwWzxUXj5/sandbox/tKFj0Lsy9VolUdOziyqivE-img-5_1770147427000_na1fn_aWNvbi1jaHJvbWUtZXh0ZW5zaW9u.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvY093cE9QYVBXTGRNa1p3V3p4VVhqNS9zYW5kYm94L3RLRmowTHN5OVZvbFVkT3ppeXFpdkUtaW1nLTVfMTc3MDE0NzQyNzAwMF9uYTFmbl9hV052YmkxamFISnZiV1V0WlhoMFpXNXphVzl1LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=jYrl7rwUq9nb6M2Md2JfR3EwQZYLHtHrkA2NIahh5Ig2otZXpJlFNJLPiec5dfXZyLcIQnKC-8q09lx3FPPOcOqWlBuZS6Wvu45SClfgQH4Vs0765wIbMqVAKCS9W6xYf7-NG6WDwFBbj8Q0tM5uCGwxTuCY64uE70RLvno3TDwG5vnjDGd2UqmZDzxJUMLQa24fK8vfwj3fx2YgDnWypiuMtMe74SWJrb0n36geEk76kokLR4e6abCbWWAaN~XGmf42g9P4UHJkcHdadaU4z-2ACBj8fMaFYLIMYv1EPmeuRjn81rYBEH3DvLhwy7LDD26GjY--V-WN-1fDkO99sQ__"
              alt="ScreenGrabber Icon"
              className="w-24 h-24 mx-auto mb-6"
            />
          </div>
          
          <h2 className="text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Download ScreenGrabber v1.0.2 and start capturing scrolling screenshots with ease
          </p>
          
          <a
            href="https://github.com/yourusername/screengrabber-extension/releases/latest"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-orange-600 font-bold text-lg rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1 hover:scale-105"
          >
            <Download className="w-6 h-6" />
            Download Extension (v1.0.2)
          </a>
          
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-orange-100">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>Free & Open Source</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>Works on All Websites</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>Privacy First</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">
            © 2026 ScreenGrabber. Built with ❤️ for the community.
          </p>
          <p className="text-sm mt-2">
            All data stays local on your computer. No external servers.
          </p>
        </div>
      </footer>
    </div>
  );
}
