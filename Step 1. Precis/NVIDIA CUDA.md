# NVIDIA CUDA: making a first research workload worth moving

**Proposed challenge:** Removing adoption barriers.

**Authors:** Alex Kim and Jayson R. Sumabat  
**Status:** Draft for team review; no interview or instructor approval recorded.

## Precis

For a small research team, a faster GPU is useful only if it makes the whole research task easier to finish. We propose to study adoption of NVIDIA CUDA for teams with a recurring, slow numerical workload currently handled in Python on CPUs.

The obstacle may not be awareness of GPU performance. It could be the work needed to choose a suitable library, obtain compatible hardware, check results, and maintain the code after the person who adapted it leaves. Existing libraries such as CuPy also complicate the story: a team may benefit from CUDA without deciding to write low-level GPU code.

Our agent will compare the main adoption barriers for a bounded workload and consider optimized CPU execution or shared computing support as alternatives. It will recommend one support or evaluation priority and specify what evidence would justify proceeding. Alex's engineering background and Jayson's research experience give us complementary perspectives, but neither establishes a CUDA customer interview. The output will be a marketing strategy for helping a defined customer adopt appropriately, not a software port or a promise of universal speedups.

## Sources and scope notes

NVIDIA's [CUDA Toolkit](https://developer.nvidia.com/cuda/toolkit) and [best-practices guide](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/) establish the offering and workload-assessment approach. [CuPy's overview](https://docs.cupy.dev/en/stable/overview.html) documents a higher-level route and support for an alternative GPU platform. Public sources accessed November 2, 2026.

[Read the strategy audit](../Step%202.%20Strategy%20Audit/NVIDIA%20CUDA.md) | [Compare all options](../ProjectSuggestion.md)
