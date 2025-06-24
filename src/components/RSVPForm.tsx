import React from "react";
import { useToast } from "@/hooks/use-toast";

const RSVPForm = () => {
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: Record<string, string> = {};

    for (const [key, value] of formData.entries()) {
      payload[key] = value.toString();
    }

    const guid = form.getAttribute("data-guid") || (window as any).guid;
    const formId = form.getAttribute("data-form-id") || "default";

    if (!guid) {
      toast({
        title: "Missing GUID",
        description: "Form GUID not found. Please contact support.",
      });
      return;
    }

    payload["_form_id"] = formId;

    try {
      const res = await fetch(`https://api_url.com/rsvp/${guid}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast({
          title: "RSVP Submitted!",
          description: "Thank you for your response. We can't wait to celebrate with you!",
        });
        form.reset();
      } else {
        toast({
          title: "Submission failed",
          description: "Something went wrong. Please try again later.",
        });
      }
    } catch (err) {
      console.error("Form submit error:", err);
      toast({
        title: "Error",
        description: "There was a problem sending your RSVP.",
      });
    }
  };

  return (
    <section id="rsvp" className="py-20 bg-gradient-to-b from-rose-50 to-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-rose-900 mb-4">RSVP</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Please let us know if you'll be joining us on our special day
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
            data-guid="testGuid"
            data-form-id="form1"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-rose-900 font-medium mb-2">Full Name *</label>
                <input type="text" name="name" required className="w-full px-4 py-3 border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500" />
              </div>
              <div>
                <label className="block text-rose-900 font-medium mb-2">Email *</label>
                <input type="email" name="email" required className="w-full px-4 py-3 border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-rose-900 font-medium mb-2">Will you attend? *</label>
                <select name="attending" required className="w-full px-4 py-3 border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500">
                  <option value="">Please select</option>
                  <option value="yes">Yes, I'll be there!</option>
                  <option value="no">Sorry, can't make it</option>
                </select>
              </div>
              <div>
                <label className="block text-rose-900 font-medium mb-2">Number of Guests</label>
                <select name="guests" className="w-full px-4 py-3 border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500">
                  <option value="1">Just me</option>
                  <option value="2">2 guests</option>
                  <option value="3">3 guests</option>
                  <option value="4">4 guests</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-rose-900 font-medium mb-2">Dietary Restrictions</label>
              <input type="text" name="dietary" className="w-full px-4 py-3 border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500" />
            </div>

            <div>
              <label className="block text-rose-900 font-medium mb-2">Special Message</label>
              <textarea name="message" rows={4} className="w-full px-4 py-3 border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500 resize-none" />
            </div>

            <div className="text-center pt-6">
              <button
                type="submit"
                className="bg-rose-600 text-white px-12 py-4 rounded-full text-lg font-medium hover:bg-rose-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Send RSVP
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RSVPForm;
