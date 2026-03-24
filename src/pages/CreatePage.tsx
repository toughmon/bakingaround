import { useNavigate } from 'react-router';

export default function CreatePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-surface min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-[#fff8ef] dark:bg-stone-900 shadow-none">
        <div className="flex justify-between items-center px-6 py-4 w-full">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="text-[#703e0e] dark:text-[#d7c3b6] hover:opacity-80 transition-opacity active:scale-95 duration-200"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <h1 className="font-headline text-2xl tracking-tighter font-bold text-[#703e0e] dark:text-[#d7c3b6]">
              New Creation
            </h1>
          </div>
          <div className="flex gap-4 items-center">
            <button className="text-[#8d5524] font-label font-medium text-sm hover:opacity-80 transition-opacity">
              Save Draft
            </button>
            <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden">
              <img
                className="w-full h-full object-cover"
                alt="Close up portrait of a smiling baker"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjqkm9lHpoA0zYBeEo9zWZbFQevbvSL9YO-_bLqtQEs43h1wDs-ztz70hJbGn6_2o63Aw_rn-F3XEUMIXfw28vBY3BQ4O3fNz9f7KjSLH1cxFdcL9Iwvi3P6dsT4WklaYaUqcub2duY-4psaxi_cFjy6NKpm_o33vusmLycrzCsZcC4-7k_U-QkMOnP1qs0OdWWuWWc3jEnPuDPTBWZ0unfsJBl1xv8FZ0Hfn_Mu8byd_5n9SS-RkHrzMHjdTnQDB99922NjAX9_OZ"
              />
            </div>
          </div>
        </div>
        <div className="bg-[#fbf3e4] dark:bg-stone-800 h-px w-full" />
      </header>
      
      <main className="max-w-4xl mx-auto px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: Core Meta */}
          <div className="lg:col-span-8 space-y-10">
            {/* Hero Image Upload */}
            <div className="group relative w-full aspect-[16/9] rounded-xl bg-surface-container overflow-hidden flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/30 hover:bg-surface-container-low transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-primary text-4xl mb-2">
                add_a_photo
              </span>
              <p className="font-label font-medium text-on-surface-variant">
                Upload cover photography
              </p>
              <p className="text-xs text-outline mt-1 italic">
                High resolution, editorial style preferred
              </p>
            </div>
            
            {/* Title and Type */}
            <section className="space-y-6">
              <div className="space-y-1">
                <label className="font-label text-xs uppercase tracking-widest text-outline-variant font-bold">
                  Category
                </label>
                <div className="flex gap-3">
                  <button className="px-6 py-2 rounded-full bg-primary text-on-primary font-label text-sm font-semibold shadow-sm">
                    Recipe
                  </button>
                  <button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label text-sm font-medium hover:bg-surface-variant transition-colors">
                    Story
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <input
                  className="w-full bg-transparent border-none text-4xl md:text-5xl font-headline font-bold text-primary placeholder:text-outline-variant focus:ring-0 px-0 py-2 leading-tight"
                  placeholder="Title of your masterpiece..."
                  type="text"
                />
                <div className="h-px w-24 bg-primary-container" />
              </div>
              <div className="space-y-1">
                <textarea
                  className="w-full bg-transparent border-none text-xl font-body text-on-surface-variant placeholder:text-outline-variant/60 focus:ring-0 px-0 resize-none"
                  placeholder="Tell the story behind this bake..."
                  rows={3}
                />
              </div>
            </section>
            
            {/* Steps Section */}
            <section className="space-y-8">
              <div className="flex justify-between items-end">
                <h2 className="font-headline text-2xl text-primary">The Process</h2>
                <button className="flex items-center gap-2 text-primary font-label font-bold text-sm hover:opacity-70 transition-opacity">
                  <span className="material-symbols-outlined text-lg">add_circle</span>
                  Add Step
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Step 1 */}
                <div className="p-6 rounded-xl bg-surface-container-low flex gap-6 group transition-all">
                  <div className="flex-shrink-0">
                    <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-lg italic">
                      1
                    </span>
                  </div>
                  <div className="flex-grow space-y-3">
                    <textarea
                      className="w-full bg-transparent border-none text-on-surface font-body p-0 focus:ring-0 resize-none h-12"
                      placeholder="Describe the first step of your baking process..."
                    />
                    <div className="flex gap-4">
                      <button className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                        <span className="material-symbols-outlined text-sm">timer</span>
                        Set Timer
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-xs font-bold">
                        <span className="material-symbols-outlined text-sm">photo_camera</span>
                        Add Detail Photo
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Step 2 (Simplified) */}
                <div className="p-6 rounded-xl bg-surface-container-low/50 flex gap-6 opacity-60">
                  <div className="flex-shrink-0">
                    <span className="w-10 h-10 rounded-full border border-outline-variant text-outline-variant flex items-center justify-center font-headline text-lg italic">
                      2
                    </span>
                  </div>
                  <div className="flex-grow">
                    <p className="font-body text-outline-variant italic py-2">
                      Click to add next step...
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
          
          {/* Right Side: Metadata / Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            {/* Ingredients Card */}
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm space-y-6">
              <h3 className="font-headline text-xl text-primary border-b border-surface-container pb-4">
                Ingredients
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3 w-full">
                    <span className="material-symbols-outlined text-primary-container text-sm">
                      drag_indicator
                    </span>
                    <input
                      className="bg-transparent border-none p-0 text-sm font-body text-on-surface focus:ring-0 w-full"
                      placeholder="500g Bread Flour"
                      type="text"
                    />
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 text-error transition-opacity">
                    <span className="material-symbols-outlined text-sm">remove_circle</span>
                  </button>
                </div>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3 w-full">
                    <span className="material-symbols-outlined text-primary-container text-sm">
                      drag_indicator
                    </span>
                    <input
                      className="bg-transparent border-none p-0 text-sm font-body text-on-surface focus:ring-0 w-full"
                      placeholder="350ml Warm Water"
                      type="text"
                    />
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 text-error transition-opacity">
                    <span className="material-symbols-outlined text-sm">remove_circle</span>
                  </button>
                </div>
              </div>
              <button className="w-full py-3 rounded-lg border border-dashed border-outline-variant text-on-surface-variant font-label text-xs font-bold uppercase tracking-widest hover:bg-surface-container transition-colors">
                Add Ingredient
              </button>
            </div>
            
            {/* Recipe Settings */}
            <div className="bg-surface-container-low p-8 rounded-xl space-y-6">
              <h3 className="font-label text-xs uppercase tracking-widest text-outline font-bold">
                Details
              </h3>
              <div className="space-y-5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    <span className="text-sm font-body text-on-surface">Prep Time</span>
                  </div>
                  <input
                    className="w-16 bg-surface-container-highest border-none rounded-lg text-xs font-bold p-2 text-center text-primary focus:ring-1 focus:ring-primary"
                    placeholder="20m"
                    type="text"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">outdoor_grill</span>
                    <span className="text-sm font-body text-on-surface">Bake Time</span>
                  </div>
                  <input
                    className="w-16 bg-surface-container-highest border-none rounded-lg text-xs font-bold p-2 text-center text-primary focus:ring-1 focus:ring-primary"
                    placeholder="45m"
                    type="text"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">signal_cellular_alt</span>
                    <span className="text-sm font-body text-on-surface">Difficulty</span>
                  </div>
                  <select className="bg-transparent border-none text-xs font-bold text-primary p-0 text-right focus:ring-0 appearance-none text-right">
                    <option>Intermediate</option>
                    <option>Beginner</option>
                    <option>Master</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* Publish Guidance */}
            <div className="p-6 border border-primary-container/20 rounded-xl bg-primary-container/5 italic">
              <p className="text-sm text-primary leading-relaxed font-headline">
                "The Hearth is a place for stories. Share the aroma of your kitchen through descriptive words and high-contrast photography."
              </p>
            </div>
          </div>
        </div>
      </main>
      
      {/* Bottom Actions (Mobile/Web Hybrid) */}
      <div className="fixed bottom-0 left-0 w-full bg-[#fff8ef]/80 backdrop-blur-md z-50 px-6 py-4 border-t border-surface-container-highest/30 pb-safe">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="hidden md:flex flex-col">
            <span className="text-xs font-label uppercase tracking-widest text-outline">
              Visibility
            </span>
            <span className="text-sm font-bold text-primary flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">public</span>
              Public Community
            </span>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-6 md:px-10 py-4 rounded-full bg-surface-container-highest text-on-surface-variant font-label text-sm font-bold uppercase tracking-widest hover:opacity-80 transition-opacity">
              Discard
            </button>
            <button className="flex-1 md:flex-none px-6 md:px-12 py-4 rounded-full bg-gradient-to-br from-[#703e0e] to-[#8d5524] text-white font-label text-sm font-bold uppercase tracking-widest shadow-lg hover:shadow-xl active:scale-95 transition-all">
              Publish to Hearth
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
