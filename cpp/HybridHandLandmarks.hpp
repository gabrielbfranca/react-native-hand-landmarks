#pragma once
#include <vector>
#include "HybridHandLandmarksSpec.hpp"

namespace margelo::nitro::handlandmarks {
class HybridHandLandmarks : public HybridHandLandmarksSpec {
    public:
        HybridHandLandmarks() : HybridObject(TAG), HybridHandLandmarksSpec() {}
       
        double sum(double a, double b) override;
    };
} // namespace margelo::nitro::handlandmarks
