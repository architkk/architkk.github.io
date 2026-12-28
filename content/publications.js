/* PUBLICATIONS
   To add a paper: copy one block from { to }, paste it at the top of the list, and change the words between the quote marks.
   type:   "journal", "conference" or "chapter"
   doi:    just the DOI, such as "10.1109/TCYB.2025.3650460" (leave "" if there is none yet)
   topics: any of "learning", "vision", "robust", "agents", "fault". A paper can have several, or none: topics: []
           "learning" is only for physics-informed work (PINN, Koopman, physics plus neural ODE), not all machine learning.
   keywords: the methods or uses in the paper, such as "Sliding Mode Control". Copy the spelling from another paper so they group together.
             The Keyword menu on the page fills itself from these.
   cited:  number of citations on Google Scholar. The date they were read is in citations.js.
   A star after a name marks an equal first author. */
window.PUBLICATIONS = [
  {
    type: "journal",
    year: 2026,
    title: "A Physics-Informed Koopman Operator Framework for Decentralized Discrete-Time Sequential Control of a Modular Aerial Parcel Delivery Robot",
    authors: "Archit Krishna Kamath, Peng Shi and Ramesh K. Agarwal",
    venue: "International Journal of Mechanical System Dynamics, early access, 2026",
    doi: "10.1002/msd2.70085",
    topics: ["agents", "learning"],
    keywords: ["Koopman Operators", "Aerial Transport"],
    cited: 1
  },
  {
    type: "journal",
    year: 2026,
    title: "Physics-Informed Koopman Neural Operator for Augmented Dynamics Visual Servoing of Multirotors",
    authors: "Archit Krishna Kamath, Bing Yan, Peng Shi and Mir Feroskhan",
    venue: "IEEE Transactions on Automation Science and Engineering, vol. 23, pp. 4639–4653, 2026",
    doi: "10.1109/TASE.2026.3661115",
    topics: ["vision", "learning"],
    keywords: ["Koopman Operators", "Visual Servoing", "Model Predictive Control"],
    cited: 11
  },
  {
    type: "journal",
    year: 2026,
    title: "Physics-Embedded Networks: Improving Convergence and Precision of Physics-Informed Neural Networks for Real-Time Applications",
    authors: "Archit Krishna Kamath and Mir Feroskhan",
    venue: "IEEE Transactions on Cybernetics, vol. 56, no. 5, pp. 2451–2463, 2026",
    doi: "10.1109/TCYB.2025.3650460",
    topics: ["learning", "vision"],
    keywords: ["Physics-Informed Neural Networks", "Visual Servoing"],
    cited: 12
  },
  {
    type: "journal",
    year: 2026,
    title: "ParcelDrone: A Modular and Graph Neural Network-Based Decentralized Approach to Aerial Parcel Delivery",
    authors: "Jun Kiat Tan*, Archit Krishna Kamath*, Peng Shi and Mir Feroskhan",
    venue: "Engineering Applications of Artificial Intelligence, vol. 164, 113216, 2026",
    doi: "10.1016/j.engappai.2025.113216",
    topics: ["agents"],
    keywords: ["Graph Neural Networks", "Aerial Transport"],
    cited: 3
  },
  {
    type: "journal",
    year: 2025,
    title: "Augmented Dynamics Visual Servoing: Mapping Image Variations to Multirotor’s Input Commands",
    authors: "Archit Krishna Kamath and Mir Feroskhan",
    venue: "IEEE Transactions on Aerospace and Electronic Systems, vol. 61, no. 5, pp. 14928–14942, 2025",
    doi: "10.1109/TAES.2025.3588479",
    topics: ["vision", "robust"],
    keywords: ["Visual Servoing", "Sliding Mode Control"],
    cited: 10
  },
  {
    type: "journal",
    year: 2025,
    title: "HEXmorph: Fault Tolerance Against Single and Dual Rotor Failure Using Geometric Morphing on Hexacopter",
    authors: "Jun Kiat Tan*, Archit Krishna Kamath*, Karanjot Singh and Mir Feroskhan",
    venue: "Robotics and Autonomous Systems, 105047, 2025",
    doi: "10.1016/j.robot.2025.105047",
    topics: ["fault", "robust"],
    keywords: ["Sliding Mode Control"],
    cited: 6
  },
  {
    type: "journal",
    year: 2025,
    title: "Physics-Based Learning of Quadrotor Crash Area Using Kolmogorov-Arnold and Physics-Informed Neural Networks",
    authors: "Anush Kumar Sivakumar, Archit Krishna Kamath, T Thanaraj and Mir Feroskhan",
    venue: "Aerospace Science and Technology, vol. 164, 110359, 2025",
    doi: "10.1016/j.ast.2025.110359",
    topics: ["learning"],
    keywords: ["Crash Prediction", "Physics-Informed Neural Networks", "Kolmogorov-Arnold Networks"],
    cited: 14
  },
  {
    type: "journal",
    year: 2025,
    title: "Depth-Independent Augmented Dynamics Visual Servoing of Multirotors",
    authors: "Archit Krishna Kamath, Zewei Zheng and Mir Feroskhan",
    venue: "IEEE Transactions on Aerospace and Electronic Systems, vol. 61, no. 2, pp. 5444–5453, 2025",
    doi: "10.1109/TAES.2024.3496418",
    topics: ["vision", "robust"],
    keywords: ["Visual Servoing", "Sliding Mode Control"],
    cited: 17
  },
  {
    type: "journal",
    year: 2024,
    title: "A Physics-Informed Neural Network Approach to Augmented Dynamics Visual Servoing of Multirotors",
    authors: "Archit Krishna Kamath, Sreenatha G. Anavatti and Mir Feroskhan",
    venue: "IEEE Transactions on Cybernetics, vol. 54, no. 11, pp. 6319–6332, 2024",
    doi: "10.1109/TCYB.2024.3413072",
    topics: ["vision", "learning"],
    keywords: ["Physics-Informed Neural Networks", "Visual Servoing", "Model Predictive Control"],
    cited: 59
  },
  {
    type: "journal",
    year: 2024,
    title: "Addressing Target Loss and Actuator Saturation in Visual Servoing of Multirotors: A Nonrecursive Augmented Dynamics Control Approach",
    authors: "Archit Krishna Kamath and Mir Feroskhan",
    venue: "Nonlinear Engineering, vol. 13, no. 1, 20240018, 2024",
    doi: "10.1515/nleng-2024-0018",
    topics: ["vision", "robust"],
    keywords: ["Visual Servoing"],
    cited: 13
  },
  {
    type: "journal",
    year: 2022,
    title: "An Adaptive Fast Terminal Sliding-Mode Controller with Power Rate Proportional Reaching Law for Quadrotor Position and Altitude Tracking",
    authors: "Vibhu Kumar Tripathi, Archit Krishna Kamath, Laxmidhar Behera, Nishchal Kumar Verma and Saeid Nahavandi",
    venue: "IEEE Transactions on Systems, Man, and Cybernetics: Systems, vol. 52, no. 6, pp. 3612–3625, 2022",
    doi: "10.1109/TSMC.2021.3072099",
    topics: ["robust"],
    keywords: ["Sliding Mode Control", "Adaptive Control"],
    cited: 85
  },
  {
    type: "journal",
    year: 2022,
    title: "A Disturbance Observer-Based Intelligent Finite-Time Sliding Mode Flight Controller Design for an Autonomous Quadrotor",
    authors: "Vibhu Kumar Tripathi, Subhash Chand Yogi, Archit Krishna Kamath, Laxmidhar Behera, Nishchal Kumar Verma and Saeid Nahavandi",
    venue: "IEEE Systems Journal, vol. 16, no. 1, pp. 1649–1660, 2022",
    doi: "10.1109/JSYST.2021.3078826",
    topics: ["robust"],
    keywords: ["Sliding Mode Control", "Observers and Estimation"],
    cited: 27
  },
  {
    type: "journal",
    year: 2020,
    title: "Finite-Time Super Twisting Sliding Mode Controller Based on Higher-Order Sliding Mode Observer for Real-Time Trajectory Tracking of a Quadrotor",
    authors: "Vibhu Kumar Tripathi, Archit Krishna Kamath, Laxmidhar Behera, Nishchal Kumar Verma and Saeid Nahavandi",
    venue: "IET Control Theory & Applications, vol. 14, no. 16, pp. 2359–2371, 2020",
    doi: "10.1049/iet-cta.2020.0348",
    topics: ["robust"],
    keywords: ["Sliding Mode Control", "Observers and Estimation"],
    cited: 64
  },
  {
    type: "conference",
    year: 2026,
    title: "Stability-Governed Neural ODE Augmentation for Real-Time Quadrotor Control under Regime-Dependent Uncertainty",
    authors: "Archit Krishna Kamath, Saeid Nahavandi, Peng Shi and Mir Feroskhan",
    venue: "IEEE International Conference on Systems, Man, and Cybernetics (SMC), pp. 77–84, 2026",
    doi: "10.1109/SMC63593.2026.11789301",
    topics: ["learning"],
    keywords: ["Neural ODEs"],
    cited: 0
  },
  {
    type: "conference",
    year: 2026,
    title: "PINN-Based Kolmogorov-Arnold Networks for Actuator Fault Diagnosis in Aerial Robots",
    authors: "T Thanaraj, Archit Krishna Kamath, Lu Xiaoqiang and Mir Feroskhan",
    venue: "IEEE International Conference on Systems, Man, and Cybernetics (SMC), pp. 65–70, 2026",
    doi: "10.1109/SMC63593.2026.11788249",
    topics: ["fault", "learning"],
    keywords: ["Fault Diagnosis", "Physics-Informed Neural Networks", "Kolmogorov-Arnold Networks"],
    cited: 0
  },
  {
    type: "conference",
    year: 2026,
    title: "Learning-Based Crash Area Prediction for Hexarotors Using Kolmogorov-Arnold Networks",
    authors: "Anush Kumar Sivakumar, T Thanaraj, Archit Krishna Kamath and Mir Feroskhan",
    venue: "IEEE International Conference on Human-Machine Systems (ICHMS), pp. 476–481, 2026",
    doi: "10.1109/ICHMS69701.2026.11602349",
    topics: [],
    keywords: ["Crash Prediction", "Kolmogorov-Arnold Networks"],
    cited: 1
  },
  {
    type: "conference",
    year: 2026,
    title: "Modeling Augmented Visual Servoing Dynamics of Over-Actuated Multirotors Using Persistently-Excited Physics-Informed Neural Networks",
    authors: "Michael Shi, Archit Krishna Kamath and Bing Yan",
    venue: "IEEE International Joint Conference on Cybernetics and Computational Cybernetics (ICCC), pp. 1–8, 2026",
    doi: "10.1109/ICCC68994.2026.11511605",
    topics: ["vision", "learning"],
    keywords: ["Physics-Informed Neural Networks", "Visual Servoing", "Model Predictive Control"],
    cited: 0
  },
  {
    type: "conference",
    year: 2025,
    title: "Physics-Informed Split Extended Dynamic Mode Decomposition and Real-Time Sequential Action Control of Multirotors with Partially Known Dynamics",
    authors: "Archit Krishna Kamath, Saeid Nahavandi, Sreenatha G. Anavatti and Mir Feroskhan",
    venue: "IEEE International Conference on Systems, Man, and Cybernetics (SMC), pp. 5851–5857, 2025",
    doi: "10.1109/SMC58881.2025.11343672",
    topics: ["learning"],
    keywords: ["Koopman Operators"],
    cited: 0
  },
  {
    type: "conference",
    year: 2025,
    title: "A Physics-Informed Approach to Intelligent Actuator-Fault Diagnosis in Multirotor UAVs",
    authors: "T Thanaraj, Archit Krishna Kamath and Mir Feroskhan",
    venue: "IEEE International Conference on Systems, Man, and Cybernetics (SMC), pp. 5858–5863, 2025",
    doi: "10.1109/SMC58881.2025.11342883",
    topics: ["fault", "learning"],
    keywords: ["Fault Diagnosis", "Physics-Informed Neural Networks"],
    cited: 5
  },
  {
    type: "conference",
    year: 2025,
    title: "Prescribed Performance Finite-Time Observer-Based Super-Twisting Controller for Cooperative Aerial Suspended Transport Systems",
    authors: "Lu Xiaoqiang, Archit Krishna Kamath, T Thanaraj and Mir Feroskhan",
    venue: "IEEE International Conference on Systems, Man, and Cybernetics (SMC), pp. 1225–1231, 2025",
    doi: "10.1109/SMC58881.2025.11343030",
    topics: ["robust", "agents"],
    keywords: ["Sliding Mode Control", "Observers and Estimation", "Aerial Transport"],
    cited: 0
  },
  {
    type: "conference",
    year: 2025,
    title: "Monotonically Weighted Nonlinear Model Predictive Control for Dynamics-Driven Visual Servoing of an Over-Actuated Quadrotor",
    authors: "Archit Krishna Kamath, Anush Kumar Sivakumar and Mir Feroskhan",
    venue: "International Conference on Unmanned Aircraft Systems (ICUAS), pp. 1152–1159, 2025",
    doi: "10.1109/ICUAS65942.2025.11007914",
    topics: ["vision", "robust"],
    keywords: ["Model Predictive Control", "Visual Servoing"],
    cited: 2
  },
  {
    type: "conference",
    year: 2025,
    title: "Enhancing Yaw Control Authority and Resilience for eVTOL Aircraft through Rotor Canting Configuration",
    authors: "Archit Krishna Kamath, T Thanaraj, Lu Xiaoqiang, J. Wang and Mir Feroskhan",
    venue: "Autonomous VTOL Technical Meeting (AVTOL), Vertical Flight Society, 2025",
    doi: "10.4050/SM_AVTOL_2025-5312",
    topics: [],
    keywords: ["Aircraft Design"],
    cited: 1
  },
  {
    type: "conference",
    year: 2024,
    title: "Fixed-Time Fractional-Order Sliding Mode Control for Image-Based Visual Servoing of Hexarotor",
    authors: "Archit Krishna Kamath, Chan Nga Teng and Mir Feroskhan",
    venue: "International Conference on Unmanned Aircraft Systems (ICUAS), pp. 512–521, 2024",
    doi: "10.1109/ICUAS60882.2024.10556898",
    topics: ["vision", "robust"],
    keywords: ["Sliding Mode Control", "Visual Servoing"],
    cited: 7
  },
  {
    type: "conference",
    year: 2024,
    title: "Robust Decentralised Control for Modular Aerial Parcel Delivery Using Persistently Excited Physics-Informed Neural Networks",
    authors: "Archit Krishna Kamath, Saeid Nahavandi, Sreenatha G. Anavatti and Mir Feroskhan",
    venue: "IEEE International Conference on Systems, Man, and Cybernetics (SMC), pp. 4262–4269, 2024",
    doi: "10.1109/SMC54092.2024.10831896",
    topics: ["agents", "learning"],
    keywords: ["Physics-Informed Neural Networks", "Aerial Transport"],
    cited: 6
  },
  {
    type: "conference",
    year: 2024,
    title: "Dynamics-Driven Visual Servoing of Over-Actuated Quadrotors",
    authors: "Archit Krishna Kamath, Sreenatha G. Anavatti and Mir Feroskhan",
    venue: "International Conference on Control, Automation, Robotics and Vision (ICARCV), pp. 632–638, 2024",
    doi: "10.1109/ICARCV63323.2024.10821537",
    topics: ["vision"],
    keywords: ["Visual Servoing"],
    cited: 3
  },
  {
    type: "conference",
    year: 2023,
    title: "Modelling and Sliding Mode Control of a Stereo Vision Augmented 6 DoF Quadrotor System",
    authors: "Archit Krishna Kamath, Tanmoy Dam, Heera Lal Maurya, Padmini Singh, Ranjith Ravindranathan Nair and Saeid Nahavandi",
    venue: "International Conference on Advanced Robotics (ICAR), pp. 425–430, 2023",
    doi: "10.1109/ICAR58858.2023.10407005",
    topics: ["vision", "robust"],
    keywords: ["Sliding Mode Control", "Visual Servoing"],
    cited: 4
  },
  {
    type: "conference",
    year: 2023,
    title: "Velocity Estimator and Twisting Control Based Formation of Mobile Robots in Presence of Delay",
    authors: "Padmini Singh, Vivek Kumar, Heera Lal Maurya and Archit Krishna Kamath",
    venue: "IEEE International Conference on Smart Technologies for Power, Energy and Control (STPEC), pp. 1–6, 2023",
    doi: "10.1109/STPEC59253.2023.10431143",
    topics: ["agents", "robust"],
    keywords: ["Formation Control", "Sliding Mode Control", "Observers and Estimation"],
    cited: 1
  },
  {
    type: "conference",
    year: 2022,
    title: "Sliding Mode Control of a Vision Augmented 3 DoF Quadrotor with Input and State Constraints",
    authors: "Archit Krishna Kamath, Subhash Chand Yogi, Laxmidhar Behera, Padmini Singh and Saeid Nahavandi",
    venue: "International Conference on Unmanned Aircraft Systems (ICUAS), pp. 1555–1560, 2022",
    doi: "10.1109/ICUAS54217.2022.9836125",
    topics: ["vision", "robust"],
    keywords: ["Sliding Mode Control", "Visual Servoing"],
    cited: 1
  },
  {
    type: "conference",
    year: 2022,
    title: "Back-Stepping Nonlinear Integral Sliding Mode Control of a Vision Augmented 3 DoF Quadrotor in the Presence of System Uncertainties and Bounded Disturbances",
    authors: "Archit Krishna Kamath, Subhash Chand Yogi, Laxmidhar Behera, Ranjith Ravindranathan Nair and Saeid Nahavandi",
    venue: "IEEE International Conference on Control & Automation (ICCA), pp. 541–546, 2022",
    doi: "10.1109/ICCA54724.2022.9831815",
    topics: ["vision", "robust"],
    keywords: ["Sliding Mode Control", "Visual Servoing", "Adaptive Control"],
    cited: 2
  },
  {
    type: "conference",
    year: 2022,
    title: "Trajectory Tracking Control of a Quadrotor UAV Using an Auto-Tuning Robust Sliding Mode Controller",
    authors: "Subhash Chand Yogi, Archit Krishna Kamath, Padmini Singh and Laxmidhar Behera",
    venue: "International Conference on Unmanned Aircraft Systems (ICUAS), pp. 345–353, 2022",
    doi: "10.1109/ICUAS54217.2022.9836152",
    topics: ["robust"],
    keywords: ["Sliding Mode Control"],
    cited: 6
  },
  {
    type: "conference",
    year: 2021,
    title: "Vision Augmented 3 DoF Quadrotor Control Using a Non-Singular Fast-Terminal Sliding Mode Modified Super-Twisting Controller",
    authors: "Archit Krishna Kamath, Subhash Chand Yogi, Laxmidhar Behera and Saeid Nahavandi",
    venue: "IEEE International Conference on Systems, Man, and Cybernetics (SMC), pp. 2030–2036, 2021",
    doi: "10.1109/SMC52423.2021.9659168",
    topics: ["vision", "robust"],
    keywords: ["Sliding Mode Control", "Visual Servoing"],
    cited: 16
  },
  {
    type: "conference",
    year: 2021,
    title: "Lane Prediction by Autonomous Vehicle in Highway Traffic Using Artificial Neural Networks",
    authors: "Namratha Raj, Kusumika Krori Dutta and Archit Krishna Kamath",
    venue: "International Conference on Electrical, Computer and Communication Technologies (ICECCT), pp. 1–6, 2021",
    doi: "10.1109/ICECCT52121.2021.9616881",
    topics: [],
    keywords: ["Machine Learning", "Autonomous Vehicles"],
    cited: 6
  },
  {
    type: "conference",
    year: 2020,
    title: "Real-Time Trajectory Tracking of a Quadrotor Using Adaptive Backstepping Controller and RNN Based Uncertainty Observer",
    authors: "Subhash Chand Yogi, Vibhu Kumar Tripathi, Archit Krishna Kamath and Laxmidhar Behera",
    venue: "International Joint Conference on Neural Networks (IJCNN), pp. 1–8, 2020",
    doi: "10.1109/IJCNN48605.2020.9207450",
    topics: ["robust"],
    keywords: ["Adaptive Control", "Observers and Estimation", "Machine Learning"],
    cited: 5
  },
  {
    type: "conference",
    year: 2019,
    title: "Fast Terminal Sliding Mode Super Twisting Controller for Position and Altitude Tracking of the Quadrotor",
    authors: "Vibhu Kumar Tripathi, Archit Krishna Kamath, Nishchal Kumar Verma and Laxmidhar Behera",
    venue: "International Conference on Robotics and Automation (ICRA), pp. 6468–6474, 2019",
    doi: "10.1109/ICRA.2019.8794296",
    topics: ["robust"],
    keywords: ["Sliding Mode Control"],
    cited: 40
  },
  {
    type: "conference",
    year: 2019,
    title: "Vision-Based Fast-Terminal Sliding Mode Super Twisting Controller for Autonomous Landing of a Quadrotor on a Static Platform",
    authors: "Archit Krishna Kamath, Vibhu Kumar Tripathi, Subhash Chand Yogi and Laxmidhar Behera",
    venue: "IEEE International Conference on Robot and Human Interactive Communication (RO-MAN), pp. 1–6, 2019",
    doi: "10.1109/RO-MAN46459.2019.8956302",
    topics: ["vision", "robust"],
    keywords: ["Sliding Mode Control", "Autonomous Landing and Tracking"],
    cited: 11
  },
  {
    type: "conference",
    year: 2019,
    title: "Vision-Based Fractional Order Sliding Mode Control for Autonomous Vehicle Tracking by a Quadrotor UAV",
    authors: "Heera Lal Maurya, Archit Krishna Kamath, Nishchal Kumar Verma and Laxmidhar Behera",
    venue: "IEEE International Conference on Robot and Human Interactive Communication (RO-MAN), pp. 1–6, 2019",
    doi: "10.1109/RO-MAN46459.2019.8956317",
    topics: ["vision", "robust"],
    keywords: ["Sliding Mode Control", "Autonomous Landing and Tracking"],
    cited: 15
  },
  {
    type: "conference",
    year: 2019,
    title: "Q-Learning Based Navigation of a Quadrotor Using Non-Singular Terminal Sliding Mode Control",
    authors: "Subhash Chand Yogi, Vibhu Kumar Tripathi, Archit Krishna Kamath and Laxmidhar Behera",
    venue: "IEEE International Conference on Robot and Human Interactive Communication (RO-MAN), pp. 1–6, 2019",
    doi: "10.1109/RO-MAN46459.2019.8956365",
    topics: ["robust"],
    keywords: ["Reinforcement Learning", "Sliding Mode Control"],
    cited: 4
  },
  {
    type: "chapter",
    year: 2024,
    title: "Machine Learning-Based Intelligent Power Systems",
    authors: "Kusumika Krori Dutta, S Poornima, R Subha, Lipika Deka and Archit Krishna Kamath",
    venue: "Automated Secure Computing for Next-Generation Systems, John Wiley & Sons, pp. 319–344, 2024",
    doi: "10.1002/9781394213948.ch16",
    topics: [],
    keywords: ["Machine Learning", "Power Systems"],
    cited: 5
  },
  {
    type: "chapter",
    year: 2019,
    title: "Vision-Based Autonomous Control Schemes for Quadrotor Unmanned Aerial Vehicle",
    authors: "Archit Krishna Kamath, Vibhu Kumar Tripathi and Laxmidhar Behera",
    venue: "Unmanned Robotic Systems and Applications, IntechOpen, 2019",
    doi: "10.5772/intechopen.86057",
    topics: ["vision", "robust"],
    keywords: ["Sliding Mode Control", "Autonomous Landing and Tracking"],
    cited: 15
  }
];
