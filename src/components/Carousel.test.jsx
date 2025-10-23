import { render, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import '@testing-library/jest-dom/vitest';
import Carousel from "./Carousel";
import TEST_IMAGES from "../testData.js";

describe("Carousel component", () => {
    it("renders without crashing (smoke test)", () => {
        render(<Carousel photos={TEST_IMAGES} title="Test Carousel" />);
    });

    it("matches snapshot", () => {
        const { asFragment } = render(<Carousel photos={TEST_IMAGES} title="Test Carousel" />);
        expect(asFragment()).toMatchSnapshot();
    });

    it("works when you click on the right arrow", () => {
        const { container } = render(
            <Carousel
                photos={TEST_IMAGES}
                title="images for testing"
            />
        );

        // expect the first image to show, but not the second
        expect(
            container.querySelector('img[alt="testing image 1"]')
        ).toBeInTheDocument();
        expect(
            container.querySelector('img[alt="testing image 2"]')
        ).not.toBeInTheDocument();

        // move forward in the carousel
        const rightArrow = container.querySelector(".bi-arrow-right-circle");
        fireEvent.click(rightArrow);

        // expect the second image to show, but not the first
        expect(
            container.querySelector('img[alt="testing image 1"]')
        ).not.toBeInTheDocument();
        expect(
            container.querySelector('img[alt="testing image 2"]')
        ).toBeInTheDocument();
    });
});