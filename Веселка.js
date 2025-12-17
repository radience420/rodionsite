// Вибір усіх ліній
const paths = document.querySelectorAll("svg path");

// Кольори
const hex = ["323a8f", "008059", "fd9e26", "c40001", "f01f47"];

// Кастомні криві анімації
const ez = (i) =>
    CustomEase.create("ez" + i, "M0,0 C0.6,0.16 " + (0.6 - (i + 1) / 8) + ",1 1,1");

// Часова лінія
const tl = gsap.timeline({ repeat: -1 });

paths.forEach((p, i) => {
    const length = p.getTotalLength();

    tl.add(
        gsap.timeline()
            .set(p, { stroke: "#" + hex[i] })
            .from(p, { duration: 1.9, drawSVG: "0 35", ease: ez(5 - i) })
            .to(p, { duration: 1.1, drawSVG: (length - 35) + " 100%", ease: ez(i) })
            .to(
                p,
                {
                    duration: 0.9,
                    stroke: "#" + hex[4 - i],
                    x: -240,
                    ease: ez(i)
                },
                "-=0.2"
            ),
        0
    );
});

// Зупинка / запуск при кліку
window.onpointerup = () => {
    const state = tl.reversed() ? 1 : 0;
    gsap.to(tl, { timeScale: state ? 1 : -1 });
    gsap.to("svg", { filter: "saturate(" + state + ")" });
    gsap.to("body", { background: ["#111", "#211e1a"][state] });
};
