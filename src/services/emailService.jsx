const GOOGLE_SHEETS_URL = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;
const CONVERTKIT_API_KEY = import.meta.env.VITE_CONVERTKIT_API_KEY;
const CONVERTKIT_FORM_ID = import.meta.env.VITE_CONVERTKIT_FORM_ID;

// Email service configuration
const EMAIL_SERVICE = import.meta.env.VITE_EMAIL_SERVICE || 'google_sheets'; // 'google_sheets' or 'convertkit'

async function submitToGoogleSheets(email, source = 'hero') {
  if (!GOOGLE_SHEETS_URL) {
    throw new Error('Google Sheets webhook URL not configured');
  }

  try {
    // Send the request - no-cors means we can't read the response
    fetch(GOOGLE_SHEETS_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        source,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
      }),
    });

    // Add a small delay to allow the request to complete
    await new Promise(resolve => setTimeout(resolve, 500));

    return { success: true };
  } catch (error) {
    console.error('Network error:', error);
    throw new Error('Network error. Please check your connection.');
  }
}

async function submitToConvertKit(email, source = 'hero') {
  if (!CONVERTKIT_API_KEY || !CONVERTKIT_FORM_ID) {
    throw new Error('ConvertKit API not configured');
  }

  const response = await fetch(
    `https://api.convertkit.com/v3/forms/${CONVERTKIT_FORM_ID}/subscribe`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        api_key: CONVERTKIT_API_KEY,
        email,
        tags: [source], // Tag emails by source
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to submit to ConvertKit');
  }

  return await response.json();
}

/**
 * Main email submission function
 * Automatically uses the configured service
 */
export async function submitEmail(email, source = 'hero') {
  // Validate email
  if (!email || !email.includes('@')) {
    throw new Error('Please enter a valid email address');
  }

  try {
    if (EMAIL_SERVICE === 'convertkit') {
      return await submitToConvertKit(email, source);
    } else {
      return await submitToGoogleSheets(email, source);
    }
  } catch (error) {
    console.error('Email submission error:', error);
    throw error;
  }
}

/**
 * Example Component Usage
 */
export function EmailFormExample() {
  const [email, setEmail] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    setIsSubmitting(true);

    
    try {
      await submitEmail(email, 'hero'); // or 'cta', 'footer', etc.
      setIsSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 bg-gray-900 rounded-lg max-w-md mx-auto">
      <h3 className="text-xl font-bold mb-4">Email Service Example</h3>
      
      {isSubmitted ? (
        <div className="text-center">
          <svg className="w-16 h-16 mx-auto mb-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-green-500 font-semibold">Success!</p>
          <p className="text-gray-400 mt-2">You're on the list.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 mb-3"
          />
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {isSubmitting ? 'Submitting...' : 'Join Waitlist'}
          </button>
          
          {error && (
            <p className="mt-3 text-red-400 text-sm">{error}</p>
          )}
        </form>
      )}
      
      <div className="mt-8 p-4 bg-gray-800 rounded text-xs text-gray-400">
        <p className="font-semibold mb-2">Current Configuration:</p>
        <p>Service: <span className="text-blue-400">{EMAIL_SERVICE}</span></p>
        <p>Google Sheets: {GOOGLE_SHEETS_URL ? '✓ Configured' : '✗ Not configured'}</p>
        <p>ConvertKit: {CONVERTKIT_API_KEY ? '✓ Configured' : '✗ Not configured'}</p>
      </div>
    </div>
  );
}