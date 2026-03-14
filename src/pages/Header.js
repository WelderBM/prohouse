import { Button, Card, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import CountDown from "../components/functions/CountDown";
import { motion } from "framer-motion";
import AnimationTitles from "../components/functions/AnimationTitles";

// Variantes de animação reutilizáveis
const slideInLeft = {
    hidden:  { x: -80, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 60, damping: 18, duration: 0.9 },
    },
};

const slideInRight = {
    hidden:  { x: 80, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 60, damping: 18, duration: 0.9 },
    },
};

const fadeInUp = {
    hidden:  { y: 40, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.7, ease: "easeOut" },
    },
};

// Like button handler
function like(e) {
    return e.target.classList.value === "fa-regular fa-heart like"
        ? (e.target.classList.value = "fa-solid fa-heart like text-danger")
        : (e.target.classList.value = "fa-regular fa-heart like");
}

function Loading() {
    return (
        <div className="loading position-relative">
            {/* Blob de luz decorativo */}
            <span className="blob-light" aria-hidden="true" />

            <Container className="d-flex justify-content-between align-items-center gap-md-5 flex-column flex-md-row mt-3 mt-xl-4 overflow-hidden py-5">

                {/* ── Coluna esquerda: texto + stats ── */}
                <motion.div
                    variants={slideInLeft}
                    initial="hidden"
                    animate="visible"
                >
                    <AnimationTitles 
                        title="Future of real estate investing 2025" 
                        className="display-2 fw-bold mb-4"
                    />

                    <motion.p
                        className="gray-90 mt-3 fs-5"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        Our real estate is virtual property you can purchase on
                        a metaverse platform
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                    >
                        <Button className="m-0 my-3 px-5 py-2 fs-5 fw-bold">
                            Explore
                        </Button>
                    </motion.div>

                    {/* Stats — apenas desktop */}
                    <motion.div
                        className="d-none d-md-flex justify-content-between align-items-center my-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                    >
                        {[
                            { value: "12K+", label: "properties" },
                            { value: "10K+", label: "auction" },
                            { value: "12K+", label: "developers" },
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.9 + i * 0.15, duration: 0.5 }}
                            >
                                <h5 className="fw-bold fs-1 hero-stat-value">
                                    {stat.value}
                                </h5>
                                <span className="hero-stat-label">
                                    {stat.label}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* ── Coluna direita: cards flutuantes ── */}
                <motion.div
                    variants={slideInRight}
                    initial="hidden"
                    animate="visible"
                    className="w-100 my-5"
                >
                    <div className="cards">
                        {/* Card 1 */}
                        <Card className="bg-black-100 rounded">
                            <Card.Body className="p-2">
                                <div className="rounded overflow-hidden position-relative">
                                    <Card.Img
                                        variant="top"
                                        alt="Residence Rybna"
                                        src={require("../images/properties/house_big-1.webp")}
                                    />
                                    <i
                                        className="fa-regular fa-heart like"
                                        onClick={like}
                                    ></i>
                                </div>
                                <h5 className="mt-2 fw-normal"
                                    style={{ color: "var(--color-text)" }}>
                                    Residence Rybna
                                </h5>
                                <p className="gray-90">@Norway estate agency</p>
                                <div className="d-flex">
                                    <div className="me-3">
                                        <CountDown h={18} m={21} s={8} />
                                        <span className="gray-90">Remaining Time</span>
                                    </div>
                                    <div>
                                        <h6 style={{ color: "var(--color-text)" }}>
                                            29.71 ETH
                                        </h6>
                                        <span className="gray-90">Current Bid</span>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>

                        {/* Card 2 */}
                        <Card className="bg-black-100">
                            <Card.Body className="p-2">
                                <div className="rounded overflow-hidden position-relative">
                                    <Card.Img
                                        variant="top"
                                        alt="Blue Sky"
                                        src={require("../images/properties/house_big.webp")}
                                    />
                                    <i
                                        className="fa-regular fa-heart like"
                                        onClick={like}
                                    ></i>
                                </div>
                                <h5 className="mt-2 fw-normal"
                                    style={{ color: "var(--color-text)" }}>
                                    Blue Sky
                                </h5>
                                <p className="gray-90">@US California Real Estate</p>
                                <div className="d-flex">
                                    <div className="me-3">
                                        <CountDown h={23} m={16} s={11} />
                                        <span className="gray-90">Remaining Time</span>
                                    </div>
                                    <div>
                                        <h6 style={{ color: "var(--color-text)" }}>
                                            17.31 ETH
                                        </h6>
                                        <span className="gray-90">Current Bid</span>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </div>
                </motion.div>

                {/* ── Stats — apenas mobile ── */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="d-md-none d-flex justify-content-between align-items-center my-4 features"
                >
                    <div>
                        <h5 className="fw-bold fs-1 hero-stat-value">12K+</h5>
                        <span className="hero-stat-label">properties</span>
                    </div>
                    <div>
                        <h5 className="fw-bold fs-1 hero-stat-value">10K+</h5>
                        <span className="hero-stat-label">auction</span>
                    </div>
                    <div>
                        <h5 className="fw-bold fs-1 hero-stat-value">12K+</h5>
                        <span className="hero-stat-label">developers</span>
                    </div>
                </motion.div>
            </Container>
        </div>
    );
}

export default Loading;
