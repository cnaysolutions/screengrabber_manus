/**
 * Installation Instructions Page
 * Based on UPDATE_v1.0.2.md content
 */

import { CheckCircle2, Download, AlertCircle, ExternalLink } from 'lucide-react';

export default function Install() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50/30 to-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-semibold mb-4">
            <CheckCircle2 className="w-4 h-4" />
            <span>Version 1.0.2</span>
          </div>
          
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Installation Guide
          </h1>
          
          <p className="text-xl text-gray-600">
            Get ScreenGrabber up and running in 5 simple steps
          </p>
        </div>

        {/* Quick Install Steps */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Download className="w-6 h-6 text-orange-600" />
            Quick Installation
          </h2>
          
          <div className="space-y-6">
            {[
              {
                step: 1,
                title: 'Download the Extension',
                description: 'Download the latest version (v1.0.2) from GitHub releases'
              },
              {
                step: 2,
                title: 'Extract the ZIP File',
                description: 'Unzip the downloaded file to a location on your computer'
              },
              {
                step: 3,
                title: 'Open Chrome Extensions',
                description: 'Go to chrome://extensions/ in your browser'
              },
              {
                step: 4,
                title: 'Enable Developer Mode',
                description: 'Toggle the "Developer mode" switch in the top-right corner'
              },
              {
                step: 5,
                title: 'Load the Extension',
                description: 'Click "Load unpacked" and select the screengrabber-extension folder'
              }
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-xl">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-green-800 font-semibold">
                  That's it! The orange ScreenGrabber icon will appear in your toolbar.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What's New */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-xl p-8 text-white mb-12">
          <h2 className="text-2xl font-bold mb-6">
            What's New in v1.0.2
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Fixed Capture Region</p>
                <p className="text-orange-100">
                  The capture region now stays perfectly fixed on your screen while you scroll
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Improved Copy Functionality</p>
                <p className="text-orange-100">
                  "Copy All" now properly copies images with annotations as rich HTML
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testing Guide */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Testing the Extension
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">
                Test 1: Fixed Capture Region
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-600 ml-4">
                <li>Open any long webpage (news article, blog post)</li>
                <li>Click ScreenGrabber icon → "Start Capture"</li>
                <li>Position the selection box and click "Confirm"</li>
                <li>Watch the orange border - it should stay perfectly still</li>
                <li>Scroll down slowly - the border shouldn't move at all</li>
                <li>✅ Success: Border stays fixed, frames are captured</li>
              </ol>
            </div>
            
            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">
                Test 2: Copy All Frames
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-600 ml-4">
                <li>After capturing frames, open the sidebar</li>
                <li>Add some annotations to frames (optional)</li>
                <li>Click the copy icon → "Copy All at Once"</li>
                <li>Open ChatGPT or Claude</li>
                <li>Paste (Ctrl+V or Cmd+V)</li>
                <li>✅ Success: All images appear with annotations!</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-orange-600" />
            Troubleshooting
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                Problem: Capture region still moves
              </h3>
              <p className="text-gray-600 mb-2">Fix:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                <li>Make sure you updated to v1.0.2</li>
                <li>Refresh the webpage (F5)</li>
                <li>Try removing and reinstalling the extension</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                Problem: Copy All doesn't paste images
              </h3>
              <p className="text-gray-600 mb-2">Fix:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                <li>Try the "Download as HTML" option instead</li>
                <li>Some applications don't support rich HTML paste</li>
                <li>The HTML file will have all your images and annotations</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-gray-900 mb-2">
                Problem: Extension doesn't work after update
              </h3>
              <p className="text-gray-600 mb-2">Fix:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                <li>Go to chrome://extensions/</li>
                <li>Find ScreenGrabber and click the reload button (🔄)</li>
                <li>Refresh your webpage</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Download CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/yourusername/screengrabber-extension/releases/latest"
            className="inline-flex items-center gap-3 px-10 py-5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <Download className="w-6 h-6" />
            Download v1.0.2
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
