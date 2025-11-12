import {useTranslations} from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('about');
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          {t('title')}
        </h1>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-600 mb-6">
              {t('description')}
            </p>
            <p className="text-gray-600 mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Skills</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">JavaScript</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">TypeScript</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">React</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">Next.js</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">Node.js</span>
              </div>
            </div>
          </div>
          <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
            <span className="text-gray-500">Profile Image</span>
          </div>
        </div>
      </div>
    </div>
  );
}