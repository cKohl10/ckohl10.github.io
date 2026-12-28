#!/usr/bin/env python3
"""Generates index.html, projects/index.html and projects/<slug>/index.html.

Edit the content below, then run:  python3 tools/build.py
Each project needs media/projects/<slug>.mp4 (cover) and <slug>.jpg (poster).
A project with "demo" text also needs <slug>-demo.mp4 and .jpg, shown at the bottom of its page.
"""
import re
from html import escape as e
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EMAIL = "carson.kohlbrenner@colorado.edu"
SCHOLAR = "https://scholar.google.com/citations?hl=en&user=kroi6Q4AAAAJ"
GITHUB = "https://github.com/ckohl10/"
LINKEDIN = "https://www.linkedin.com/in/carson-kohlbrenner-98658b206/"
MEDIUM = "https://medium.com/@carson.kohlbrenner"

SKIN, LEARN, AUTO = "Robot skin", "Learning and control", "Autonomy and perception"

# "stills": True means no footage exists, so the cover is edited from published figures.
PROJECTS = [
 dict(slug="gentact-prox", group=SKIN, title="GenTact-Prox", year="2026", venue="ICRA 2026",
  summary="A 3D-printed skin that lets a robot arm sense objects up to 18 cm away and react before contact.",
  role="Lead author", tools="Blender geometry nodes, multi-material 3D printing, ESP32, neural network ensembles, Franka FR3",
  links=[("Paper", "https://ieeexplore.ieee.org/abstract/document/11695936"), ("arXiv", "https://arxiv.org/abs/2603.04714"), ("Project page", "https://hiro-group.ronc.one/gentacttoolbox/websites/icra2026/icra2026.html"), ("Full video", "https://youtu.be/8Mn4mdptqYg"), ("Code", "https://github.com/cKohl10/GenTact")],
  body="""<h2>The problem</h2><p>Robots that share space with people do better when they can anticipate contact, not just register it. Cameras lose sight of the space right next to the arm, and most robot skins only report a touch once it has happened.</p>
<h2>What we built</h2><p>GenTact-Prox is a fully 3D-printed skin that senses both touch and proximity. Each unit is generated around the robot's own geometry, printed with conductive electrodes and wiring inside, and snapped onto the arm without adhesive.</p>
<p>Because the electrodes are irregular, there is no simple formula for what each one can see. We had a robot sweep an object over every unit, then trained an ensemble of 100 neural networks to predict where a nearby object is and how certain that prediction is. The result is a map of the space around the body where the skin can be trusted.</p>
<h2>Results</h2><ul><li>Detection ranges from 2.6 to 18 cm, depending on the sensor.</li><li>Five skin units running together on a Franka Research 3 arm.</li><li>A reactive controller that slows and moves away as a hand approaches, then resumes its motion.</li></ul>""",
  people="Carson Kohlbrenner, Anna Soukhovei, Caleb Escobedo, Nataliya Nechyporenko, Alessandro Roncone",
  fig="Generated skin, printed skin, and the sensing field around the arm.", credit="Edited from the ICRA 2026 project videos, photos and lab recordings. The design overlay and printing cutaway are rendered from the project's own Blender generator, aligned to the real robot. The glow around the arm illustrates the sensing field and is not measured data. The hand-sensing shot is sped up about 1.7x and the skin fitting slightly. The closing collision avoidance demo is uncut and plays at 4x, as labeled."),
 dict(slug="humanoid-dodgeball", group=LEARN, title="Humanoid Dodgeball", year="2025 – 2026", venue="In review, RSS 2027. Workshops at ICRA and CoRL 2026",
  summary="A humanoid learns to dodge thrown balls using only on-body sensors, and we test whether a world model helps.",
  role="Lead author on all three papers; one of three authors on the course project they grew from", tools="Isaac Lab, PPO, world models, MuJoCo MPC, Unitree H1-2 (simulation)",
  links=[("arXiv", "https://arxiv.org/abs/2610.31891"), ("Original report (PDF)", "data_new/Bullet_Time.pdf"), ("Code", "https://github.com/cKohl10/H12_Bullet_Time")],
  body="""<h2>The problem</h2><p>Sensors spread over a robot's body are hard to occlude, but it is unclear which properties matter when a policy has to learn from them. How far should they see? Do they need direction, or is distance enough? And does it help a robot to predict contact before it happens?</p>
<h2>What we did</h2><p>We used dodgeball as the benchmark. A simulated H1-2 with 64 sensors on its upper body learns to avoid incoming balls while staying on its feet. We then varied sensor type, coverage and range, retraining the policy for each combination.</p>
<p>For Move, Don't Think, we also built a proximity world model. It forecasts what the sensors will read next, then uses that forecast to predict when and where a ball will hit. We gave those predictions to the policy and compared how quickly it learned with and without them.</p>
<p>The work began as a deep reinforcement learning course project, named Bullet Time, that compared learned policies with model predictive control.</p>
<h2>Results</h2><ul><li>Raw proximity readings can stand in for knowing exactly where the ball is, as long as the sensors see far enough.</li><li>Sparse, non-directional signals learned more efficiently than dense, directional ones.</li><li>Looking ahead slowed learning. With the world model's predictions, policies needed 1.1 to 2.3 times as many training steps to reach the same success rates. Even a perfect prediction of the ball's position at impact nearly doubled the training needed.</li><li>For fast reflexes with limited training, reacting to what the sensors read now worked better than predicting what comes next.</li><li>In the original project, the best learned policies avoided more than 95% of projectiles. The best model predictive control baseline avoided 31%.</li></ul>
<h2>Papers</h2><ul><li><a href="https://arxiv.org/abs/2610.31891">Move, Don't Think: Sample-Efficient Collision Avoidance with Lossy Proximity Sensors</a>. In review, RSS 2027.</li><li>Contact Anticipation Can Reduce Collision Avoidance Sample-Efficiency. Do Robots Need World Models Workshop, CoRL 2026.</li><li>Egocentric Tactile and Proximity Sensors as Observation Priors for Humanoid Collision Avoidance. RoboTac Workshop, ICRA 2026.</li></ul>""",
  people="Papers: Carson Kohlbrenner, Niraj Pudasaini, William Xie, Naren Sivagnanadasan, Nikolaus Correll, Alessandro Roncone. Bullet Time: Niraj Pudasaini, Carson Kohlbrenner, William Xie",
  fig="Learned strategies, including one failure case: leaning straight back.", credit="Edited from the project's simulation recordings, slowed to about half speed. The dark grid scenes show learned policies with different sensor setups, with lines marking what the sensors detect. The closing red-ball scenes show the model predictive control baseline. The thumbnail is a new render of the robot model in a pose from that baseline; the ball's path follows the recording, and the predicted positions and sensor beams are illustrative."),
 dict(slug="gentact-toolbox", group=SKIN, title="GenTact Toolbox", year="2024 – present", venue="ICRA 2025. MSc thesis, CU Boulder, 2025",
  summary="Open-source tools that turn any robot's 3D model into a printable, whole-body tactile skin.",
  role="Lead author and primary maintainer. The subject of my master's thesis", tools="Blender geometry nodes, Isaac Sim, ROS 2, CuRobo, multi-material 3D printing, ESP32, Franka FR3",
  links=[("Paper", "https://ieeexplore.ieee.org/abstract/document/11128675"), ("arXiv", "https://arxiv.org/abs/2412.00711"), ("MSc thesis", "https://www.proquest.com/openview/5ccff5ba3574d8affc5f542da853b243/1?pq-origsite=gscholar&cbl=18750&diss=y"), ("Project page", "https://hiro-group.ronc.one/gentacttoolbox"), ("Full video", "https://youtu.be/jV-vWe4PPsM"), ("Tutorial", "https://youtu.be/qH5VpunpglI"), ("Code", "https://github.com/cKohl10/GenTact")],
  body="""<h2>The problem</h2><p>Tactile skins are usually modular and one-size-fits-all. They ignore the shape of the robot wearing them and the job it is doing.</p>
<h2>What we built</h2><p>GenTact Toolbox is a design pipeline that starts from a robot's 3D model and ends with a working skin. It was published at ICRA 2025, and my master's thesis covers each step in depth.</p>
<h3>Generate</h3><p>The designer paints two heat maps on the robot in Blender: one for where the skin should go, and one for where touch matters most. The rest is automatic, as the video above shows. The painted area is cut out, its jagged edge is smoothed with a spline, and the surface is thickened into a form-fitting shell. Sensors are then spread over it, closer together where the map is hotter, and trimmed flush with the surface.</p>
<p>Coverage, sensor density and thickness are separate settings, so any of them can change without redoing the design.</p>
<h3>Simulate</h3><p>An Isaac Sim extension loads the same skin, records contacts during a task, and turns them into a new density map. The next version has more sensors where contact is likely and fewer where it is not.</p>
<h3>Fabricate</h3><p>The skin, sensors and wiring come off a multi-material 3D printer as one part, in regular and conductive plastic. A single printed wire links every sensor in a chain. Each one delays the electrical signal by a different amount, so a small microcontroller at the ends of the wire can tell which was touched.</p>
<h2>Results</h2><ul><li>38 skin units designed for three robots: the Franka Research 3 arm, the Unitree H1 humanoid and the Unitree Go2 quadruped.</li><li>Six units printed and mounted on the Franka arm, with 30 sensors between them.</li><li>In a live demo, detected touches told the motion planner which regions to avoid. We blocked the robot by hand 64 times, and it responded correctly 82.8% of the time, by moving around the person or refusing to move.</li><li>Most misses (72.7%) came from touching the robot just as it started a motion, because the planner only checked for contact before each move.</li></ul>
<p>The toolbox is the base for the other GenTact projects on this site.</p>""",
  people="Paper by Carson Kohlbrenner, Caleb Escobedo, S. Sandra Bae, Alexander Dickhans and Alessandro Roncone. Thesis by Carson Kohlbrenner",
  fig="One pipeline, several robots: designs for the Franka arm, Unitree H1 and Unitree Go2.",
  demo="Skins generated over the whole arm, then the printed skins in use: the robot detects a touch and plans around it.",
  credit="The cover is a new animation that runs the thesis's generation steps on the robot's 3D model, ending on a photo of the printed skins. The second video joins two clips from the ICRA 2025 project website."),
 dict(slug="conformal-eit-skin", group=SKIN, title="Conformal EIT Skin", year="2026", venue="Humanoids 2026",
  summary="A continuous printed skin that locates touch on curved surfaces, including a humanoid face.",
  role="Co-author, in collaboration with CTU Prague and TU Eindhoven", tools="Electrical impedance tomography, conductive TPU, additive manufacturing",
  links=[("arXiv", "https://arxiv.org/abs/2608.02080"), ("Full video", "https://www.youtube.com/watch?v=4dW1ETeoO1I")],
  body="""<h2>The problem</h2><p>Covering a humanoid with individual touch sensors means more wiring for every added patch, and a new layout for every curve.</p>
<h2>What we built</h2><p>This skin uses one continuous layer of flexible conductive plastic in place of separate sensors. Touching it changes the voltages measured at its boundary, and electrical impedance tomography (EIT) reconstructs where the contact happened. The same printing workflow adapts to flat, curved and face-shaped parts.</p>
<h2>Results</h2><ul><li>6 mm mean localization error over 18 contact positions on a curved prototype, with no supervised post-processing.</li><li>Shown on a flat patch, a U-shaped patch and a patch shaped like the iCub humanoid's face.</li><li>Best Presentation Finalist at Humanoids 2026.</li></ul>""",
  people="Haofeng Chen, Carson Kohlbrenner, Jiri Kubik, Lukas Rustler, Alexander Dickhans, Karel Bartunek, Alessandro Roncone, Hyosang Lee, Matej Hoffmann",
  credit="Edited from the paper's accompanying video by the Humanoid and Cognitive Robotics group, CTU Prague. Shown at 3x, as labeled."),
 dict(slug="hybrid-skin", group=SKIN, title="Hybrid Touch and Depth Skin", year="2025 – 2026", venue="Workshops at ICRA 2026 and Humanoids 2025", stills=True,
  summary="Form-fitting depth sensors that need no calibration, later combined with touch and proximity under a soft cover.",
  role="Lead author (hybrid skin), co-author (form-fitting depth sensors)", tools="Time-of-flight imagers, self-capacitance, Blender, 3D printing, TPU and conductive PLA, ESP32-C6, ROS, Franka FR3",
  links=[("Hybrid skin paper", "https://arxiv.org/abs/2604.25563"), ("Depth sensor paper", "https://arxiv.org/abs/2603.23725"), ("GenTact Toolbox", "https://hiro-group.ronc.one/gentacttoolbox")],
  body="""<h2>The problem</h2><p>A sensor on a robot's arm is only useful if you know exactly where it is and where it points, and working that out by hand is slow and error-prone. Earlier printed skins also used one kind of sensor and hard plastic, which limits what they can detect and makes contact harsher than it needs to be.</p>
<p>We took these on in two steps: first depth sensors that fit the robot, then a full skin that adds touch and a soft cover.</p>
<h2>Step one: form-fitting depth sensors (2025)</h2><p>The skin is generated to fit one specific link of the robot, with a snap-in mount for each circuit board. Every sensor's position is known from the design, so there is nothing left to calibrate.</p>
<ul><li>Eight depth imagers on one forearm skin, made with $3.70 of filament.</li><li>Obstacles captured up to 3.5 m away, with enough detail to show the hole in a roll of tape.</li><li>Readings were taken after more than ten removals and refits, without manual recalibration.</li></ul>
<h2>Step two: the hybrid skin (2026)</h2><p>Each unit stacks three layers: printed capacitive rings for touch and close range, time-of-flight imagers for depth up to 4 m, and a flexible cover that absorbs impact. Threaded inserts connect the printed traces straight to the electronics, replacing hand-run wires.</p>
<ul><li>Six units with 40 sensing elements deployed over a Franka Research 3 arm.</li><li>Live point clouds of approaching people, storage bins and a cluttered cabinet, seen from the arm itself.</li><li>With the soft cover on, the capacitive signal rises as the skin is squeezed, giving a cue for pressure.</li></ul>""",
  people="Hybrid skin by Carson Kohlbrenner, Caleb Escobedo, Sayak Ray, Alexander Dickhans, Anna Soukhovei, Nickolaus Jackoski, Lyle Antieau and Alessandro Roncone. Form-fitting depth sensors by Anna Soukhovei, Carson Kohlbrenner, Caleb Escobedo, Alexander Gholmieh, Alexander Dickhans and Alessandro Roncone",
  fig="The hybrid skin in three scenes, with the matching point clouds below.",
  demo="The first version: form-fitting depth sensors on the forearm, with point clouds beside the real scene.",
  credit="Both videos are edited from photos and figures in the papers."),
 dict(slug="alligatr", group=AUTO, title="ALLIGATR Drone", year="2023 – 2024", venue="CU Boulder senior capstone",
  summary="An autonomous quadrotor that finds, tracks and localizes ground vehicles to within 2 m.",
  role="Sensing team lead and CFO", tools="Jetson Nano, ROS, ArduPilot, OpenCV, Gazebo, dual cameras",
  links=[("Flight video", "https://www.youtube.com/watch?v=9KemoTeZBSk"), ("Simulation video", "https://www.youtube.com/watch?v=ZcgO562upSc"), ("Report (PDF)", "data_new/FFR___ALLIGATR.pdf"), ("Code", "https://github.com/nolans12/ALLIGATR")],
  body="""<h2>The mission</h2><p>ALLIGATR stands for Autonomous Localization for GPS-denied Aerial Tracking and Reconnaissance. The drone searches an area, detects two ground vehicles by their AR tags, and estimates where each one is, with all processing on board.</p>
<h2>How it works</h2><p>A wide-angle camera handles the search and a first coarse estimate while the drone circles the target. It then hovers overhead and switches to a narrow camera for a finer one. The final phase localizes both vehicles together.</p>
<h2>My part</h2><p>I led the sensing team: selecting the processor and cameras, analyzing their error, testing the hardware, and writing the nonlinear least squares Monte Carlo simulation used to predict localization accuracy. I also managed the project budget and purchasing.</p>
<h2>Results</h2><p>The full mission was flown outdoors, and targets were localized to within 2 m RMS.</p>""",
  people="Carson Kohlbrenner, Thomas Dunnington, Nolan Stevenson, Nyah Baltazar, Andrew Kabos, Marcus Quintanilla, Yarden Kelmann, Blair Schulze, Nicholas Grant, Zane Vandivere, Lucia Witikko, Brendan Bradley",
  credit="Edited from the team's flight demo, published by Nolan Stevenson."),
 dict(slug="self-landing-rocket", group=LEARN, title="Self-Landing Rocket", year="2024", venue="Decision Making Under Uncertainty",
  summary="Three controllers, one landing pad: classical control, imitation learning and deep Q-learning compared.",
  role="One of three authors", tools="Deep Q-networks, DAgger, PD control, Blender",
  links=[("Full video", "https://www.youtube.com/watch?v=wehH65Jpyrw"), ("Report (PDF)", "data_new/Self_Landing_Rocket_Paper.pdf"), ("Code", "https://github.com/cKohl10/Self_Landing_Rocket")],
  body="""<h2>The question</h2><p>Can a learned policy land a booster as reliably as a hand-tuned controller? We built a two-dimensional rocket simulation with thrust vectoring and tested three approaches on it.</p>
<h2>Results</h2><ul><li><strong>PD control</strong> landed within tolerance 95.4% of the time.</li><li><strong>Imitation learning</strong> (DAgger), trained on the PD controller, reached 94.75%.</li><li><strong>Deep Q-learning</strong> landed 69.7% of the time. It found a faster, riskier strategy that earned the most reward.</li></ul>
<p>The Q-network's score was a useful lesson in reward design: it did exactly what the reward asked for, which was not quite the same as landing safely.</p>""",
  people="Carson Kohlbrenner, Thomas Dunnington, Owen Craig",
  credit="Edited from the project video: the deep Q-network's landing, rendered from simulation. The first shots are sped up 3x, as labeled."),
 dict(slug="ltl-drone-planner", group=AUTO, title="Search and Rescue Drone Planner", year="2023", venue="Algorithmic Motion Planning",
  summary="Turns a map of a forest into a flight plan that visits targets in order and avoids the trees.",
  role="One of two authors", tools="Linear temporal logic, OMPL, C++, ROS, ArduCopter, Gazebo",
  links=[("Full video", "https://www.youtube.com/watch?v=m26Y-9Ag40A"), ("Report (PDF)", "data_new/Drone_LTL_Planner_Paper.pdf"), ("Code", "https://github.com/cKohl10/Drone_LTL_Planner")],
  body="""<h2>The problem</h2><p>Searching a dense forest on foot is slow. We wanted an operator to mark regions on a satellite image, set their priority, and get back a flight plan.</p>
<h2>How it works</h2><p>The image becomes a map of open ground and obstacles. The mission, such as visiting three regions in a set order, is written in linear temporal logic. A planner built on OMPL then searches for a collision-free path that satisfies it, and the waypoints go to an ArduCopter autopilot through ROS.</p>
<h2>Results</h2><p>In a simulated Gazebo forest, the quadcopter flew the planned route and reached each point of interest without a collision.</p>""",
  people="Carson Kohlbrenner, Nolan Stevenson", credit="Edited from the project's simulation video, published by Nolan Stevenson."),
 dict(slug="euroc-slam", group=AUTO, title="Drone SLAM in Foxglove", year="2025", venue="Foxglove tutorial",
  summary="A tutorial that takes a classic drone dataset from raw files to live mapping and visualization.",
  role="Author", tools="ROS 2, RTAB-Map, MCAP, Foxglove SDK, Python",
  links=[("Article", "https://foxglove.dev/blog/converting-euroc-mav-dataset-to-mcap"), ("Code", "https://github.com/cKohl10/euroc-2-mcap")],
  body="""<h2>What it covers</h2><p>The EuRoC MAV dataset is a standard benchmark for visual-inertial SLAM, but its format takes work to use with current tools. This tutorial converts it to MCAP, replays it through ROS 2, runs SLAM on the stereo and inertial data, and shows the result in Foxglove.</p>
<h2>What you see</h2><p>The video follows the Machine Hall 01 sequence. The map and flight path build up on the left, next to the drone model, the tracked camera features and the raw inertial signals.</p>""",
  people="Carson Kohlbrenner, for Foxglove. Dataset by ETH Zurich",
  fig="The reconstructed machine hall and the drone's path through it.", credit="Edited from the tutorial's video."),
 dict(slug="contact-localization", group=SKIN, title="Learned Contact Localization", year="2024", venue="Touch Processing Workshop, NeurIPS 2024",
  summary="A small neural network that finds where a curved skin was touched, without knowing its sensor layout.",
  role="Lead author (shared first authorship)", tools="Mutual capacitance sensing, neural networks, silicone casting, Arduino",
  links=[("arXiv", "https://arxiv.org/abs/2412.00689"), ("Code", "https://github.com/HIRO-group/TactileContactLocalization")],
  body="""<h2>The problem</h2><p>Most methods for locating touch assume a flat surface with evenly spaced sensors. Robot bodies are rarely flat, and sensors shift when a skin is stretched over them.</p>
<h2>What we did</h2><p>We cast a cone-shaped silicone skin with 64 sensing points at unknown, uneven positions. A short calibration records touches at known locations, and a compact neural network learns to map the raw readings to a point on the surface.</p>
<h2>Results</h2><p>The model locates touch with an error of 5.7 ± 3.0 mm, close to the acuity of a human fingertip (about 4 mm), and never needs to be told where its sensors are.</p>""",
  people="Carson Kohlbrenner, Mitchell Murray, Yutong Zhang, Caleb Escobedo, Thomas Dunnington, Nolan Stevenson, Nikolaus Correll, Alessandro Roncone",
  credit="Real footage of the skin being touched, at 1.5x, beside an illustrative render. The render's contact point is traced from the fingertip in the footage. It is not the network's recorded output."),
 dict(slug="varskin", group=SKIN, title="VARSkin", year="2023 – 2024", venue="arXiv preprint", stills=True,
  summary="A flexible skin with uneven sensor density, and a method for finding its hidden sensors to within 2 mm.",
  role="Lead author", tools="Mutual capacitance sensing, silicone casting, signal processing",
  links=[("arXiv", "https://arxiv.org/abs/2412.00672"), ("Code", "https://github.com/cKohl10/RoboSkinProject")],
  body="""<h2>The idea</h2><p>Human skin is not uniform. Fingertips are packed with receptors, while the forearm has far fewer. VARSkin brings that to robots by varying sensor density within a single flexible patch.</p>
<h2>The catch</h2><p>Once sensors are sealed inside silicone at uneven spacing, their positions are hard to know. Our method presses a grid of points on the surface, builds a heat map for each sensor, and finds the peak.</p>
<h2>Results</h2><p>On two patches with concealed layouts, one even and one uneven, the method located the sensors to within ±2 mm.</p>""",
  people="Carson Kohlbrenner, Caleb Escobedo, Nataliya Nechyporenko, Alessandro Roncone",
  fig="From touches on the surface to predicted sensor positions.", credit="Edited from figures in the paper."),
 dict(slug="tactile-clip", group=LEARN, title="CLIP for Touch", year="2024", venue="Medium tutorial", stills=True,
  summary="Training a vision-language model from scratch to name objects by how they feel.",
  role="Author", tools="PyTorch, vision transformers, contrastive learning, GelSight data",
  links=[("Article", "https://medium.com/correll-lab/training-clip-to-recognize-objects-with-tactile-sensors-8e4f480027a3"), ("Notebook", "https://colab.research.google.com/drive/1iYD2WDOGnPQSRmr0qXOLSl3eMh7S1IXt?usp=sharing")],
  body="""<h2>What it covers</h2><p>CLIP learns to match images with text. This tutorial applies the same idea to images from an optical tactile sensor, so a model can pick the description that best matches what the sensor is pressing on.</p>
<h2>How it works</h2><p>The dataset holds real and simulated touches of 18 shapes. The tutorial covers loading and augmenting the data, training the image and text encoders together, and classifying new touches.</p>
<h2>Results</h2><p>The best model named the right shape 70% of the time across 18 options. Convolutional networks reach about 97% on the same data, and the article explains why: CLIP trained from scratch needs far more examples, so starting from a pre-trained encoder is the natural next step.</p>""",
  people="Carson Kohlbrenner. Tactile dataset by Chen et al. (2022)",
  fig="Which shapes the model confuses: mostly the round ones.", credit="Edited from figures in the article. Tactile samples are from the Chen et al. (2022) dataset."),
]
# First in the home page carousel; the remaining projects follow in PROJECTS order.
SELECTED = ["gentact-prox", "gentact-toolbox", "humanoid-dodgeball", "conformal-eit-skin", "contact-localization"]

# title, venue, authors, link, project page, clip in media/thumbs
PUBS = [
 ("Move, Don't Think: Sample-Efficient Collision Avoidance with Lossy Proximity Sensors", "In review, RSS 2027", "C. Kohlbrenner, N. Pudasaini, W. Xie, N. Sivagnanadasan, N. Correll, A. Roncone", "https://arxiv.org/abs/2610.31891", "humanoid-dodgeball", "humanoid-dodgeball"),
 ("Design, Mapping, and Contact Anticipation with 3D-printed Whole-Body Tactile and Proximity Sensors", "ICRA 2026", "C. Kohlbrenner, A. Soukhovei, C. Escobedo, N. Nechyporenko, A. Roncone", "https://ieeexplore.ieee.org/abstract/document/11695936", "gentact-prox", "gentact-prox"),
 ("Toward Geometry-Scalable Whole-Body Touch for Humanoids: A 3D-Printed Conformal EIT Skin", "Humanoids 2026", "H. Chen, C. Kohlbrenner, J. Kubik, L. Rustler, A. Dickhans, K. Bartunek, A. Roncone, H. Lee, M. Hoffmann", "https://arxiv.org/abs/2608.02080", "conformal-eit-skin", "conformal-eit-skin"),
 ("GenTact Toolbox: A Computational Design Pipeline to Procedurally Generate Context-Driven 3D Printed Whole-Body Artificial Skins", "ICRA 2025", "C. Kohlbrenner, C. Escobedo, S. S. Bae, A. Dickhans, A. Roncone", "https://ieeexplore.ieee.org/abstract/document/11128675", "gentact-toolbox", "gentact-toolbox"),
 ("Procedurally Generated Whole-Body Artificial Skins for Robot Applications", "MSc thesis, 2025", "C. Kohlbrenner", "https://www.proquest.com/openview/5ccff5ba3574d8affc5f542da853b243/1?pq-origsite=gscholar&cbl=18750&diss=y", "gentact-toolbox", "thesis"),
]
EXPERIENCE = [
 ("Research Assistant", "May 2024 – present", "Human Interaction and Robotics Group, CU Boulder. World models, tactile sensors, robotic chemistry and autonomous drone inspection."),
 ("Senior ML / Robotics Engineer", "Jul 2025 – Jan 2026", "Foxglove. Built robotics demos, wrote tutorials and ran workshops on the Foxglove SDK."),
 ("Teaching Assistant", "Jan 2024 – May 2026", "CU Boulder. Orbital dynamics and controls, aerospace senior projects, introductory computer science."),
 ("Assistant Engineer", "Jul 2021 – Jan 2024", "Technology Applications Inc. Designed and built thermal straps for NASA and Army-funded programs."),
]
EDUCATION = [("PhD, Robotics", "2025 – present", "University of Colorado Boulder"), ("MSc, Autonomous Systems", "2025", "University of Colorado Boulder"), ("BSc, Aerospace Engineering", "2024", "University of Colorado Boulder, summa cum laude")]
# Old project pages that moved: {old slug: new slug}.
MOVED = {"form-fitting-tof": "hybrid-skin"}

AWARDS = [
 ("Best Presentation Finalist", "2026", "Humanoids 2026, for the conformal EIT skin"),
 ("Best Poster Award", "2026", "Towards Large-Area Tactile Sensing Skins Workshop, ICRA 2026"),
 ("Outstanding Paper Award", "2026", "University of Colorado Boulder, for GenTact-Prox"),
 ("Invited talk", "2026", "Czech Technical University in Prague, on whole-body touch for robots"),
]


def page(title, desc, root, current, body):
    nav = "".join(f'<a href="{h}"{" aria-current=page" if c == current else ""}>{c}</a>' for c, h in [("Home", root or "./"), ("Projects", root + "projects/")])
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="icon" href="{root}images/favicon/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..112,400..720&amp;display=swap">
<link rel="stylesheet" href="{root}stylesheet.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap bar"><a class="site-name" href="{root or './'}">Carson Kohlbrenner</a><nav aria-label="Main">{nav}</nav></div></header>
<main id="main" class="wrap">
{body}
</main>
<footer><div class="wrap"><span>Carson Kohlbrenner</span><a href="mailto:{EMAIL}">Email</a><a href="{root}data_new/Carson_CV.pdf">CV</a><a href="{SCHOLAR}">Google Scholar</a><a href="{GITHUB}">GitHub</a><a href="{LINKEDIN}">LinkedIn</a><a href="{MEDIUM}">Medium</a></div></footer>
<script src="{root}site.js"></script>
</body>
</html>
"""


def when(p):
    return p["venue"] if re.search(r"\d{4}", p["venue"]) else f"{p['venue']}, {p['year']}"


def newest(p):
    """Sort key: latest year first, then latest start year."""
    y = [int(n) for n in re.findall(r"\d{4}", p["year"])]
    return -y[-1], -y[0]


def card(p, root, slot=None, h="h3"):
    m = f"{root}media/projects/{p['slug']}"
    return f"""<article class="card{' feature' if slot == 0 else ''}"{'' if slot is None else f' data-slot="{slot}"'}><div class="frame"><video data-cover muted loop playsinline preload="none" poster="{m}.jpg" width="1280" height="720" aria-hidden="true" tabindex="-1"><source src="{m}.mp4" type="video/mp4"></video></div><div class="copy"><{h}><a href="{root}projects/{p['slug']}/">{e(p['title'])}</a></{h}><p>{e(p['summary'])}</p><p class="when">{e(when(p))}</p></div></article>"""


def rows(items):
    return '<ul class="rows">' + "".join(f'<li><strong>{e(a)}</strong><span class="date">{e(b)}</span><span class="sub">{e(c)}</span></li>' for a, b, c in items) + "</ul>"


def split(title, inner):
    return f'<section class="split"><h2>{title}</h2><div class="split-body">{inner}</div></section>'


MOTION = '<button class="motion" type="button" hidden>Pause videos</button>'
ARROWS = '<div class="stage"><div>' + "".join(f'<button class="arrow" type="button" data-step="{n}" aria-label="{t} project" hidden><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="{d}" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' for n, t, d in [(-1, "Previous", "M15 5l-7 7 7 7"), (1, "Next", "M9 5l7 7-7 7")]) + "</div></div>"
by = {p["slug"]: p for p in PROJECTS}


def home():
    line = SELECTED + [p["slug"] for p in PROJECTS if p["slug"] not in SELECTED]
    cards = "\n".join(card(by[s], "", i) for i, s in enumerate(line))
    pubs = '<ul class="rows pubs">' + "".join(f'''<li><a class="thumb" href="projects/{p}/" aria-label="{e(by[p]['title'])} project"><video data-loop muted loop playsinline preload="none" poster="media/thumbs/{c}.jpg" width="480" height="270" aria-hidden="true" tabindex="-1"><source src="media/thumbs/{c}.mp4" type="video/mp4"></video></a><div class="pub"><strong><a href="{e(u)}">{e(t)}</a></strong><span class="date">{e(v)}</span><span class="sub">{e(a)}</span></div></li>''' for t, v, a, u, p, c in PUBS) + f'</ul><p class="note">Workshop papers and preprints are on <a href="{SCHOLAR}">Google Scholar</a>.</p>'
    body = f"""<div class="hero"><div><h1>Carson Kohlbrenner</h1>
<p class="lede">I build robots that can feel what is around them, from 3D-printed skins to the policies that learn to use them. PhD student in robotics at the University of Colorado Boulder.</p>
<ul class="contact"><li><a class="btn" href="data_new/Carson_CV.pdf">View CV</a></li><li><a href="mailto:{EMAIL}">Email</a></li><li><a href="{GITHUB}">GitHub</a></li><li><a href="{SCHOLAR}">Google Scholar</a></li><li><a href="{LINKEDIN}">LinkedIn</a></li></ul></div>
<img class="portrait" src="imgs/profile/carson.jpg" alt="Carson Kohlbrenner" width="785" height="785"></div>
<section aria-labelledby="work"><div class="section-head"><h2 id="work">Projects</h2>{MOTION}</div>
<div class="carousel">{cards}
{ARROWS}</div><p style="margin-top:2rem"><a href="projects/">See all {len(PROJECTS)} projects</a></p></section>
{split("About", '<p>I am a second-year PhD student with a research focus on whole-body perception and humanoid reinforcement learning. My research centers around the development of novel perception systems and multi-modal learning architectures to optimize robot training performance. My research contributions include task-driven design optimization of whole-body artificial skins, a variety of whole-body tactile and proximity sensors, and proximity world models that anticipate contact before it happens.</p>')}
<section aria-labelledby="pubs"><div class="section-head"><h2 id="pubs">Publications</h2>{MOTION}</div>{pubs}</section>
{split("Experience", rows(EXPERIENCE))}
{split("Education", rows(EDUCATION))}
{split("Recognition", rows(AWARDS))}"""
    return page("Carson Kohlbrenner", "Robotics PhD student at CU Boulder working on whole-body perception and humanoid reinforcement learning.", "", "Home", body)


def listing():
    out = f'<div class="page-title"><h1>Projects</h1><p>Robot skins, learned controllers and autonomous drones.</p></div>'
    for g in [SKIN, LEARN, AUTO]:
        out += f'<section><div class="section-head"><h2>{g}</h2></div><div class="grid">' + "\n".join(card(p, "../") for p in sorted(PROJECTS, key=newest) if p["group"] == g) + "</div></section>"
    return page("Projects | Carson Kohlbrenner", "Robotics projects by Carson Kohlbrenner.", "../", "Projects", out)


def project(i):
    p, r = PROJECTS[i], "../../"
    prev, nxt = PROJECTS[i - 1], PROJECTS[(i + 1) % len(PROJECTS)]
    links = "".join(f'<a href="{e(u if u.startswith("http") else r + u)}">{e(t)}</a>' for t, u in p["links"])
    fig = f'<figure><img src="{r}media/figures/{p["slug"]}.jpg" alt="{e(p["fig"])}" loading="lazy"><figcaption class="note">{e(p["fig"])}</figcaption></figure>' if p.get("fig") else ""
    m = f"{r}media/projects/{p['slug']}"
    demo = f'<figure><video data-loop controls muted loop playsinline preload="none" poster="{m}-demo.jpg" width="1280" height="720" aria-label="{e(p["title"])} demo video"><source src="{m}-demo.mp4" type="video/mp4"></video><figcaption class="note">{e(p["demo"])}</figcaption></figure>' if p.get("demo") else ""
    body = f"""<div class="project"><header><h1>{e(p['title'])}</h1><p class="lede">{e(p['summary'])}</p></header>
<div class="article"><video data-cover controls muted loop playsinline preload="metadata" poster="{m}.jpg" width="1280" height="720" aria-label="{e(p['title'])} highlight video"><source src="{m}.mp4" type="video/mp4"></video>
<div class="prose">{p['body']}</div>{fig}{demo}<p class="people">{e(p['people'])}.</p></div>
<aside class="rail"><a class="back" href="../">All projects</a><dl><dt>Year</dt><dd>{e(p['year'])}</dd><dt>Venue</dt><dd>{e(p['venue'])}</dd><dt>Role</dt><dd>{e(p['role'])}</dd><dt>Tools</dt><dd>{e(p['tools'])}</dd><dt>Links</dt><dd>{links}</dd></dl></aside></div>
<div class="next"><a href="../{prev['slug']}/">Previous: {e(prev['title'])}</a><a href="../{nxt['slug']}/">Next: {e(nxt['title'])}</a></div>"""
    return page(f"{p['title']} | Carson Kohlbrenner", p["summary"], r, "Projects", body)


def write(path, text):
    f = ROOT / path
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    for p in PROJECTS:
        for ext in ("mp4", "jpg"):
            assert (ROOT / f"media/projects/{p['slug']}.{ext}").exists(), p["slug"]
    for *_, c in PUBS:
        for ext in ("mp4", "jpg"):
            assert (ROOT / f"media/thumbs/{c}.{ext}").exists(), c
    write("index.html", home())
    write("projects/index.html", listing())
    for i, p in enumerate(PROJECTS):
        write(f"projects/{p['slug']}/index.html", project(i))
    for old, new in MOVED.items():
        write(f"projects/{old}/index.html", f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>{e(by[new]["title"])}</title><meta http-equiv="refresh" content="0; url=../{new}/"><link rel="canonical" href="../{new}/"></head><body><p>This project is now part of <a href="../{new}/">{e(by[new]["title"])}</a>.</p></body></html>\n')
    print(f"Built {len(PROJECTS)} project pages")
