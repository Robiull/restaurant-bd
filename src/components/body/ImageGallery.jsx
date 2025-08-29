import React from "react";

export function ImageGallery() {
    return (
        <div className="container py-5">
            <h2 className="text-center fs-1 mb-5 text-uppercase fw-bold">Image Gallery</h2>
            <div className="row">
                <div className="col-md-4 px-2">
                    <div className="my-3">
                        <img src="/assets/images/gallery1.jpg" className="img-fluid" alt="Gallery-1" />
                    </div>
                    <div className="my-3">
                        <img src="/assets/images/gallery2.jpg" className="img-fluid" alt="Gallery-2" />
                    </div>
                </div>
                <div className="col-md-4 px-2">
                    <div className="my-3">
                        <img src="/assets/images/gallery3.jpg" className="img-fluid" alt="Gallery-3" />
                    </div>
                    <div className="my-3">
                        <img src="/assets/images/gallery4.jpg" className="img-fluid" alt="Gallery-4" />
                    </div>
                </div>
                <div className="col-md-4 px-2">
                    <div className="my-3">
                        <img src="/assets/images/gallery5.jpg" className="img-fluid" alt="Gallery-5" />
                    </div>
                    <div className="my-3">
                        <img src="/assets/images/gallery6.jpg" className="img-fluid" alt="Gallery-6" />
                    </div>
                </div>
            </div>
        </div>
    )
}