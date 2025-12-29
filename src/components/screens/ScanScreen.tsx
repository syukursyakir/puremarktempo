import { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function ScanScreen() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [captureMode, setCaptureMode] = useState<'upload' | 'camera'>('upload');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleScan = () => {
    // Navigate to results with the first mock scan result
    navigate('/results/1');
  };

  return (
    <div className="min-h-screen pb-24 px-6 pt-8">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="font-fraunces font-bold text-4xl text-charcoal">
            Scan Ingredients
          </h1>
          <p className="text-lg text-[#6B6560] font-manrope">
            Take or upload a photo of the ingredient list
          </p>
        </header>

        {/* Toggle Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={() => setCaptureMode('upload')}
            variant={captureMode === 'upload' ? 'default' : 'outline'}
            className={`flex-1 h-12 gap-3 rounded-xl font-manrope font-medium transition-all ${
              captureMode === 'upload'
                ? 'bg-compliant hover:bg-compliant/90 text-white'
                : 'border-2 border-[#E5E3DF] hover:border-compliant/50 text-[#6B6560]'
            }`}
          >
            <Upload className="w-5 h-5" />
            Upload Photo
          </Button>
          <Button
            onClick={() => setCaptureMode('camera')}
            variant={captureMode === 'camera' ? 'default' : 'outline'}
            className={`flex-1 h-12 gap-3 rounded-xl font-manrope font-medium transition-all ${
              captureMode === 'camera'
                ? 'bg-compliant hover:bg-compliant/90 text-white'
                : 'border-2 border-[#E5E3DF] hover:border-compliant/50 text-[#6B6560]'
            }`}
          >
            <Camera className="w-5 h-5" />
            Take Photo
          </Button>
        </div>

        {/* Upload Zone */}
        <Card className="border-2 border-dashed border-[#C5C2BB] rounded-2xl bg-white overflow-hidden transition-all duration-200 hover:border-charcoal">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture={captureMode === 'camera' ? 'environment' : undefined}
            onChange={handleImageUpload}
            className="hidden"
          />
          
          <button onClick={handleButtonClick} className="w-full">
            {uploadedImage ? (
              <div className="relative min-h-[400px]">
                <img
                  src={uploadedImage}
                  alt="Uploaded ingredient list"
                  className="w-full h-full object-contain"
                />
                <div className="absolute inset-0 border-4 border-dashed border-compliant/50 m-8 rounded-xl pointer-events-none" />
              </div>
            ) : (
              <div className="min-h-[400px] flex flex-col items-center justify-center gap-4 p-12">
                <div className="w-20 h-20 rounded-full bg-[#F5F3EF] flex items-center justify-center">
                  {captureMode === 'camera' ? (
                    <Camera className="w-10 h-10 text-[#8B8680]" />
                  ) : (
                    <Upload className="w-10 h-10 text-[#8B8680]" />
                  )}
                </div>
                <div className="text-center space-y-2">
                  <p className="font-manrope font-semibold text-charcoal text-lg">
                    {captureMode === 'camera' ? 'Take Ingredient Photo' : 'Upload Ingredient Photo'}
                  </p>
                  <p className="text-sm text-[#8B8680]">
                    {captureMode === 'camera' ? 'Click to open camera' : 'Click to browse or drag and drop'}
                  </p>
                  <p className="text-xs text-[#A8A39E]">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              </div>
            )}
          </button>
        </Card>

        {/* Instructions */}
        <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-[#FBF9F6]">
          <div className="flex gap-4">
            <ImageIcon className="w-5 h-5 text-conditional flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="font-manrope font-semibold text-charcoal">
                Tips for Best Results
              </h3>
              <ul className="text-sm text-[#6B6560] space-y-1 leading-relaxed">
                <li>• Ensure the ingredient list is clearly visible</li>
                <li>• Use good lighting to avoid shadows</li>
                <li>• Keep the camera steady and focused</li>
                <li>• Capture the entire ingredient section</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Scan Button */}
        <Button
          onClick={handleScan}
          disabled={!uploadedImage}
          className="w-full h-14 text-lg font-manrope font-semibold rounded-xl bg-compliant hover:bg-compliant/90 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
        >
          Scan Ingredients
        </Button>
      </div>
    </div>
  );
}
