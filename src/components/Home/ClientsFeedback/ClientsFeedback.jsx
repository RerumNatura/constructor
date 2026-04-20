import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { useGetClientsFeedbackQuery } from "../../../redux/api";
import "./ClientsFeedback.css";

function ClientsFeedback() {

    const {
        data: data,
        error: errorUsers,
        isLoading: isLoadingUsers,
    } = useGetClientsFeedbackQuery();

    const pagination = {
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '"></span>';
        },
    };

    return (
        <>
            <h1 className="clients__header">Отзывы наших клиентов</h1>
            <div className="participants__box">
                <div className="swiper-container">
                    <Swiper
                        modules={[Pagination]}
                        pagination={pagination}
                        spaceBetween={30}
                        className="swiper_participants_feedback"
                        grabCursor={true}
                        breakpoints={{
                            320: {
                                slidesPerView: 1
                            },
                            960: {
                                slidesPerView: 2,
                                spaceBetween: 30
                            },
                            1200: {
                                spaceBetween: 30,
                                slidesPerView: 2
                            }
                        }}
                    >
                        {data?.clientsFeedback.map((element, index) => {
                            return (
                                <SwiperSlide key={index}>
                                    <div className="participants_feedback-item">
                                        <div className="participants_feedback-item-title-alter">
                                            <div className="participants_feedback-item-avatar" style={{ backgroundImage: `url(${element.avatar})` }}></div>
                                            <div className="clients__feedback-block">
                                                <p>{element.name}</p>
                                                <p>{element.rank}</p>
                                            </div>
                                            <div className="participants_feedback-item-avatar" style={{ backgroundImage: `url(${element.img})` }}></div>
                                        </div>
                                        <p className="participants_feedback-item-feedback">
                                            {element.description}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            )
                        })}
                        <div className="swiper-pagination"></div>
                    </Swiper>
                </div>
            </div >
        </>
    );
}

export default ClientsFeedback;
