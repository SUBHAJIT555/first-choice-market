import React from "react";
import Link from "next/link";
import Image from "next/image";
// internal
import about_img from "@assets/img/about/about-1.jpg";
import { ArrowRightLong } from "@/svg";
import { siteInfo } from "@/data/contact-info";

const JewelryAbout = () => {
  return (
    <>
      <section className="tp-about-area pt-125 pb-180">
        <div className="container">
          <div className="row align-items-center">
            {/* Text side */}
            <div className="col-xl-6 col-lg-6 order-2 order-lg-1">
              <div className="tp-about-wrapper pr-60 pt-60 lg:pt-40">
                <div className="tp-section-title-wrapper-4 mb-40">
                  <span className="tp-section-title-pre-4">
                    {siteInfo.domain}
                  </span>
                  <h3 className="tp-section-title-4 fz-50">
                    Electronics, Stationery
                    <br />
                    & Everyday Style
                  </h3>
                </div>
                <div className="tp-about-content">
                  <p className="mb-20">
                    <strong>{siteInfo.companyName}</strong> is your go‑to store
                    for the things you use every day. From{" "}
                    <strong>mobiles, audio and computer gear</strong> to{" "}
                    <strong>notebooks, office supplies, garments</strong> and{" "}
                    <strong>fashion accessories</strong>, we bring it all
                    together in one easy place.
                  </p>
                  <p className="mb-25">
                    Choose from curated collections of{" "}
                    <strong>electronics</strong>,{" "}
                    <strong>stationery & desk essentials</strong>,{" "}
                    <strong>men&apos;s & women&apos;s wear</strong> and{" "}
                    <strong>accessories</strong> that help you work, study and
                    step out with confidence.
                  </p>

                  <div className="row mb-30">
                    <div className="col-sm-6">
                      <ul className="list-unstyled mb-0">
                        <li>• Mobile & laptop accessories</li>
                        <li>• Smart gadgets & audio</li>
                        <li>• Daily‑wear garments</li>
                      </ul>
                    </div>
                    <div className="col-sm-6">
                      <ul className="list-unstyled mb-0">
                        <li>• Stationery & office supplies</li>
                        <li>• Fashion jewellery & add‑ons</li>
                        <li>• Gifts & everyday picks</li>
                      </ul>
                    </div>
                  </div>

                  <div className="tp-about-btn d-flex flex-wrap gap-3">
                    <Link href="/shop" className="tp-btn">
                      Explore Products <ArrowRightLong />
                    </Link>
                    <Link href="/contact" className="tp-btn tp-btn-border">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Image side */}
            <div className="col-xl-6 col-lg-6 order-1 order-lg-2">
              <div className="tp-about-thumb-wrapper p-relative ml-10 lg:ml-0 mb-40 lg:mb-0">
                <div className="tp-about-thumb m-img rounded-3xl overflow-hidden shadow-xl">
                  <Image src={about_img} alt="About First Choice Market" />
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default JewelryAbout;
