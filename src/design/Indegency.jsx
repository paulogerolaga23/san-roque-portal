import logo from "../assets/logo.jpg";
import captain from "../assets/captain.png";

const Indegency = () => {
  return (
    <div className="bg-gray-100">
      <div
        className="bg-white mx-auto border shadow-lg flex flex-col"
        style={{ width: "210mm", height: "297mm" }}
      >
        {/* Content Area */}
        <div className="flex flex-grow">
          {/* Sidebar */}
          <div className="w-1/3 p-2">
            <div className="px-2 py-2 bg-lime-100 border-4 border-lime-600 h-full">
              <h2 className="font-bold uppercase mb-6 text-center">
                Barangay Officials:
              </h2>
              <div className="mb-6">
                <img
                  src={captain}
                  alt="Barangay Captain"
                  className="w-32 h-32 rounded-full mx-auto mb-4"
                />
                <p className="text-center font-bold">
                  Hon. Javier C. Hizon Jr.
                </p>
                <p className="text-center text-sm">Barangay Captain</p>
              </div>
              <div className="text-sm space-y-4">
                <p className="text-center">
                  <span className="font-bold">RYAN P. GONZALES</span>
                  <br />
                  (Committee on Education)
                </p>
                <p className="text-center">
                  <span className="font-bold">MANUEL C. GOMEZ</span>
                  <br />
                  (Committee on Appropriation)
                </p>
                <p className="text-center">
                  <span className="font-bold">FERNAN P. LAO</span>
                  <br />
                  (Committee on Health)
                </p>
                <p className="text-center">
                  <span className="font-bold">MICHAEL G. CUERDO</span>
                  <br />
                  (Committee on Environment)
                </p>
                <p className="text-center">
                  <span className="font-bold">PRUDENCIO D. GONZALES</span>
                  <br />
                  (Committee on Infrastructure/Public Works)
                </p>
                <p className="text-center">
                  <span className="font-bold">RENEL M. LISING</span>
                  <br />
                  (Committee on Agriculture)
                </p>
                <p className="text-center">
                  <span className="font-bold">HOMER C. TOLENTINO</span>
                  <br />
                  (Committee on Peace and Order)
                </p>
                <p>
                  <span className="font-bold">VANESSA MAE T. QUIAMBAO</span>
                  <br />
                  (Committee on Sports)
                </p>
                <p className="text-center">
                  <span className="font-bold">LOLITA L. ROSERO</span>
                  <br />
                  Barangay Treasurer
                </p>
                <p className="text-center">
                  <span className="font-bold">EDGARDO V. MANALANG</span>
                  <br />
                  Barangay Secretary
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-2/3 p-10 relative">
            {/* Watermark */}
            <img
              src={logo}
              alt="Watermark"
              className="watermark w-[400px] h-[400px]"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                opacity: 0.1,
                zIndex: 0,
              }}
            />

            <div className="content" style={{ position: "relative", zIndex: 10 }}>
              {/* Header Section */}
              <div className="text-center mb-2">
                <h1 className="text-lg">Republic of the Philippines</h1>
                <h2 className="text-lg">Province of Pampanga</h2>
                <h3 className="text-lg">Municipality of Mexico</h3>
                <h4 className="text-lg font-semibold">Barangay Parian</h4>
              </div>
              <hr className="border-b-2 border-lime-500" />
              <h2 className="text-center text-xl font-bold uppercase mt-2 mb-10">
                Office of the barangay council
              </h2>
              <h2 className="text-center text-2xl font-bold underline mb-10">
                Certificate of Indigency
              </h2>

              {/* Main Body */}
              <p className="text-justify mb-6">
                <span className="font-bold">TO WHOM IT MAY CONCERN:</span>
              </p>
              <p className="text-justify mb-6 leading-relaxed">
                THIS IS TO CERTIFY that,{" "}
                <span className="font-semibold">Rosemary Perez Gonzales</span>,
                41 years of age, is a bonafide resident of Barangay Parian,
                Mexico, Pampanga.
              </p>
              <p className="text-justify mb-6 leading-relaxed">
                IT IS FURTHER CERTIFIED that the above-named person, who is
                known to the undersigned, is a person of good moral character, a
                law-abiding citizen, and has no criminal record in this barangay
                as of this date. They are considered one of the INDIGENT members
                of our community.
              </p>
              <p className="text-justify mb-6 leading-relaxed">
                This certification is being issued upon the request of the
                above-named person for Medical/Financial Assistance and for
                whatever legal purpose it may serve their best interest.
              </p>
              <p className="text-justify mb-10 leading-relaxed">
                DONE AND ISSUED this{" "}
                <span className="font-semibold">14th day of November 2024</span>{" "}
                at Barangay Parian, Municipality of Mexico, Province of
                Pampanga, Philippines.
              </p>

              {/* Signature */}
              <div className="mt-10 text-right">
                <p className="font-bold">Hon. Javier C. Hizon Jr.</p>
                <p className="text-sm">Barangay Captain</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="w-full text-center text-sm font-semibold italic py-2"
          style={{
            backgroundImage: "linear-gradient(to right, #4caf50, #8bc34a)",
            color: "white",
          }}
        >
          <p>“Malinis at Tapat na Serbisyo”</p>
        </div>
      </div>
    </div>
  );
};

export default Indegency;
