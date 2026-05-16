// Signup page renders the two image sections exactly as in the original HTML.

export default function SignupPage() {
  return (
    <div
      className="flex flex-col items-center min-h-screen"
      style={{ backgroundColor: '#0f1117' }}
    >
      {/* BEGIN: Signup Page Container */}
      <main className="w-full max-w-[899px] flex flex-col">
        {/* BEGIN: Top Section */}
        {/* Contains the logo, title, and initial signup form fields */}
        <section className="w-full" data-purpose="top-signup-content">
          <img
            alt="Solobotagency Join the Digital Workforce Signup Form Top"
            className="w-full block"
            src="https://lh3.googleusercontent.com/aida/ADBb0uiJT1jMJ0MYWKv4WbWONW35ouODVSGxe1Xlhrfc3D-bZmP9b-BJkxxaOmxInpZHdEPlRBc7eJXNzW1RHcjnhqf74fDVBA6K-dKNgtDGnBwyhw8XfKHA1jvb2zpvKnIjtQFvkGEziXxi5mYs0hDYyIpoFdyZoR6yL4b0kMIvQRyJSEfU6dlo_eA8TANnPTxTWr6tIY4rwTjpWmZQOZC2dT4E07QWcwkLdsVBao1nFpnnkv_37_7LMlEJdOKFqbIb8i8LEXV24XKV8A"
          />
        </section>
        {/* END: Top Section */}

        {/* BEGIN: Bottom Section */}
        {/* Contains the GitHub login option and existing account sign-in link */}
        <section className="w-full" data-purpose="bottom-signup-content">
          <img
            alt="Solobotagency Sign in with GitHub and Sign in link"
            className="w-full block"
            src="https://lh3.googleusercontent.com/aida/ADBb0ugsguy7ZXaDC_nj73Q8OW0WSiWB8TZ4eY6BOVJSYpbuPjIRP5ywPwaE--0gTvUTS-2AbDdYl2NNoYPexOhmlX2f2_B0t2lzRX1e32IBjOfA6Ld5sz6Mr_b7jGpeuQMkXi6vQ_cg8SWVmNVCWwMB90v-L2UKOcjet99sj06fbIsOWbELgFVJNIHEosUwEkhuzDK4w-c69s7_X90Zuc70cc1Wh4L3mK1c_jHZpGIqguHap752S_3mrM1JKIobw7zKIXHsvnPZ0-KuNPM"
          />
        </section>
        {/* END: Bottom Section */}
      </main>
      {/* END: Signup Page Container */}
    </div>
  )
}
