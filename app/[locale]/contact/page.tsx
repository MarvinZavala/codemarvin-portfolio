import {useTranslations} from 'next-intl';

export default function ContactPage() {
  const t = useTranslations('contact');
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          {t('title')}
        </h1>
        <p className="text-xl text-gray-600 mb-12 text-center">
          {t('description')}
        </p>
        
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Send Message
          </button>
        </form>
        
        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold mb-4">Other ways to reach me</h3>
          <div className="flex justify-center space-x-6">
            <a href="mailto:your@email.com" className="text-blue-600 hover:underline">
              Email
            </a>
            <a href="https://linkedin.com" className="text-blue-600 hover:underline">
              LinkedIn
            </a>
            <a href="https://github.com" className="text-blue-600 hover:underline">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}