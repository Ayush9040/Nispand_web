import "./styles.scss";
import React, { useState } from "react";

const PrivacyPolicy = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    console.log(item);
    scrollToItem(item);
  };
  const scrollToItem = (item) => {
    const element = document.getElementById(item);
    if (element) {
      const rect = element.getBoundingClientRect();
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const targetY =
        rect.top + scrollTop - window.innerHeight / 2 + rect.height / 2;

      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };
  return (
    <div className="policy-section">
      <div className="left-sec">
        <div className="head">Terms of Service</div>
        {[
          "Acceptance of terms",
          "Use License",
          "Disclaimer",
          "Limitation",
          "Revision",
          "Links",
          "Governing law",
          "Privacy policy",
          "Other information",
        ].map((item, index) => (
          <div
            key={index}
            className={`span-content ${
              selectedItem === item ? "selected" : ""
            }`}
            onClick={() => handleItemClick(item)}
          >
            {item}
          </div>
        ))}
      </div>
      <div className="right-sec">
        <div className="head">Terms of Service</div>
        <div className="head1" id="Acceptance of terms">
          Acceptance of terms
        </div>
        <div className="text">
          Thank you for using Nispand. These Terms of Service (the "Terms") are
          intended to make you aware of your legal rights and responsibilities
          with respect to your access to and use of the Nispand website
          at www.Nispand.com (the "Site") and any related mobile or software
          applications ("Nispand Platform") including but not limited to
          delivery of information via the website whether existing now or in the
          future that link to the Terms (collectively, the "Services").
        </div>
        <div className="head1" id="Use License">
          Use License
        </div>
        <div className="text">
          Permission is granted to temporarily download one copy of the
          materials (information or software) on Nispand for personal,
          non-commercial transitory viewing only. This is the grant of a
          license, not a transfer of title, and under this license, you may not:
          Modify or copy the materials; Use the materials for any commercial
          purpose or for any public display (commercial or non-commercial);
          Attempt to decompile or reverse engineer any software contained on
          Nispand. Remove any copyright or other proprietary notations from the
          materials; or Transfer the materials to another person or "mirror" the
          materials on any other server.
        </div>
        <div className="head1" id="Disclaimer">
          Disclaimer
        </div>
        <div className="text">
          The materials on Nispand are provided on an 'as is' basis. Nispand
          makes no warranties, expressed or implied, and hereby disclaims and
          negates all other warranties including, without limitation, implied
          warranties or conditions of merchantability, fitness for a particular
          purpose, or non-infringement of intellectual property or other
          violation of rights. further, Nispand does not warrant or make any
          representations concerning the accuracy, likely results, or
          reliability of the use of the materials on its website or otherwise
          relating to such materials or on any sites linked to this site.
        </div>
        <div className="head1" id="Limitation">
          Limitation
        </div>
        <div className="text">
          In no event shall Nispand or its suppliers be liable for any damages
          (including, without limitation, damages for loss of data or profit, or
          due to business interruption) arising out of the use or inability to
          use the materials on Nispand, even if Nispand or a Nispand authorized
          representative has been notified orally or in writing of the
          possibility of such damage. Because some jurisdictions do not allow
          limitations on implied warranties, or limitations of liability for
          consequential or incidental damages, these limitations may not apply
          to you.
        </div>
        <div className="head1" id="Revision">
          Revision
        </div>
        <div className="text">
          The materials appearing on Nispand could include technical,
          typographical, or photographic errors. Nispand does not warrant that
          any of the materials on its website are accurate, complete, or
          current. Nispand may make changes to the materials contained on its
          website at any time without notice. Nispand does not, however, make
          any commitment to update the materials.
        </div>
        <div className="head1" id="Links">
          Links
        </div>
        <div className="text">
          Nispand has not reviewed all of the sites linked to its website and is
          not responsible for the contents of any such linked site. The
          inclusion of any link does not imply endorsement by Nispand of the
          site. Use of any such linked website is at the user's own risk.
        </div>
        <div className="head1" id="Miscellaneous">
          Miscellaneous
        </div>
        <div className="text">
          If any provision of this Terms of Use is found to be unenforceable or
          invalid, that provision shall be limited or eliminated to the minimum
          extent necessary so that this Terms of Use shall otherwise remain in
          full force and effect and enforceable.
        </div>
        <div className="head1" id="Governing law">
          Governing law
        </div>
        <div className="text">
          Any claim relating to Nispand shall be governed by the laws of [Your
          Country] without regard to its conflict of law provisions.
        </div>
        
        <div className="head1" id="Other information">
          Other information
        </div>
        <div className="text">
          By accessing or using Nispand, you signify your acceptance of these
          Terms and Conditions. If you do not agree to these terms, please do
          not use our website.If you have any questions about these Terms and
          Conditions, please contact us.
        </div>
        <div className="head1" id="Privacy policy">
          Privacy policy
        </div>
        <div className="text">
          Your use of Nispand is also subject to our Privacy Policy.
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
