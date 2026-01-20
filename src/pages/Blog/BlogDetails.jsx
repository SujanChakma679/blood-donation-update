import React from "react";
import { useParams, useNavigate } from "react-router";
import { Calendar, User, ArrowLeft } from "lucide-react";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Blog posts data (same as in Blog.jsx)
  const blogPosts = [
    {
      id: 1,
      title: "The Importance of Regular Blood Donation",
      excerpt: "Learn why regular blood donation is crucial for maintaining a stable blood supply and how it benefits both donors and recipients.",
      author: "Dr. Sarah Johnson",
      date: "January 10, 2026",
      image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&h=400&fit=crop",
      category: "Health",
      readTime: "5 min read",
      content: `
        <h2>Why Regular Blood Donation Matters</h2>
        <p>Blood donation is one of the most selfless acts a person can perform. Every day, thousands of people require blood transfusions due to accidents, surgeries, cancer treatments, and various medical conditions. Regular blood donation ensures that hospitals and medical facilities maintain an adequate supply to meet these critical needs.</p>

        <h3>The Impact on Recipients</h3>
        <p>A single blood donation can save up to three lives. Blood is separated into components - red blood cells, platelets, and plasma - each serving different medical purposes. Cancer patients, accident victims, surgical patients, and those with blood disorders all depend on the generosity of blood donors.</p>

        <h3>Benefits for Donors</h3>
        <p>While the primary motivation for blood donation is helping others, donors also experience health benefits:</p>
        <ul>
          <li>Free health screening before each donation</li>
          <li>Reduced risk of heart disease</li>
          <li>Stimulation of new blood cell production</li>
          <li>Sense of purpose and community contribution</li>
        </ul>

        <h3>How Often Should You Donate?</h3>
        <p>Healthy adults can donate whole blood every 56 days (8 weeks). Platelet donors can give more frequently, up to 24 times per year. It's important to maintain proper nutrition and hydration between donations.</p>

        <h3>Making It a Habit</h3>
        <p>Regular donors are the backbone of blood supply systems. By scheduling recurring donations, you ensure a steady supply for those in need. Many blood centers offer reminder systems and convenient scheduling options to make regular donation easier.</p>

        <blockquote>
          "The gift of blood is the gift of life. Regular donors are heroes who save lives every day." - Dr. Sarah Johnson
        </blockquote>

        <h3>Getting Started</h3>
        <p>If you're interested in becoming a regular blood donor, contact your local blood center or hospital. They'll guide you through the eligibility requirements and help you schedule your first donation. Remember, every donation counts!</p>
      `
    },
    {
      id: 2,
      title: "Understanding Blood Types and Compatibility",
      excerpt: "A comprehensive guide to blood types, what makes them unique, and why compatibility matters in blood transfusions.",
      author: "Michael Chen",
      date: "January 8, 2026",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=400&fit=crop",
      category: "Education",
      readTime: "7 min read",
      content: `
        <h2>The Science of Blood Types</h2>
        <p>Blood types are determined by the presence or absence of specific antigens on the surface of red blood cells. Understanding blood types is crucial for safe blood transfusions and medical treatments.</p>

        <h3>The ABO System</h3>
        <p>The ABO blood group system classifies blood into four main types:</p>
        <ul>
          <li><strong>Type A:</strong> Has A antigens on red cells and anti-B antibodies in plasma</li>
          <li><strong>Type B:</strong> Has B antigens on red cells and anti-A antibodies in plasma</li>
          <li><strong>Type AB:</strong> Has both A and B antigens, no anti-A or anti-B antibodies (universal recipient)</li>
          <li><strong>Type O:</strong> Has no A or B antigens, has both anti-A and anti-B antibodies (universal donor)</li>
        </ul>

        <h3>The Rh Factor</h3>
        <p>The Rh factor is another important blood group system. People are either Rh-positive (have the Rh antigen) or Rh-negative (don't have it). This creates eight common blood types: A+, A-, B+, B-, AB+, AB-, O+, and O-.</p>

        <h3>Why Compatibility Matters</h3>
        <p>Transfusing incompatible blood can trigger a dangerous immune response. The recipient's antibodies attack the donor's red blood cells, potentially causing serious complications or death. This is why blood typing and cross-matching are essential before transfusions.</p>

        <h3>Universal Donors and Recipients</h3>
        <p>O-negative blood is considered the universal donor type because it can be given to patients of any blood type in emergencies. AB-positive is the universal recipient type, able to receive blood from any type.</p>

        <h3>Rare Blood Types</h3>
        <p>Some blood types are extremely rare, making it challenging to find compatible donors. Maintaining a diverse donor pool is essential to help patients with rare blood types.</p>
      `
    },
    {
      id: 3,
      title: "Preparing for Your First Blood Donation",
      excerpt: "Everything you need to know before donating blood for the first time, from eligibility requirements to what to expect.",
      author: "Emily Rodriguez",
      date: "January 5, 2026",
      image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&h=400&fit=crop",
      category: "Guide",
      readTime: "6 min read",
      content: `
        <h2>Your First Blood Donation: A Complete Guide</h2>
        <p>Donating blood for the first time can feel intimidating, but understanding the process helps ease any concerns. This guide walks you through everything you need to know.</p>

        <h3>Eligibility Requirements</h3>
        <p>Basic requirements for blood donation include:</p>
        <ul>
          <li>Be at least 17 years old (16 with parental consent in some areas)</li>
          <li>Weigh at least 110 pounds</li>
          <li>Be in good general health</li>
          <li>Not have donated blood in the last 56 days</li>
        </ul>

        <h3>Before Your Donation</h3>
        <p>Preparation is key to a successful donation:</p>
        <ul>
          <li>Get a good night's sleep</li>
          <li>Eat a healthy meal</li>
          <li>Drink plenty of water</li>
          <li>Bring a valid ID</li>
          <li>Wear comfortable clothing with sleeves that can be rolled up</li>
        </ul>

        <h3>The Donation Process</h3>
        <p>Here's what happens during your visit:</p>
        <ol>
          <li><strong>Registration:</strong> Provide identification and complete paperwork</li>
          <li><strong>Health Screening:</strong> Answer questions about your health history</li>
          <li><strong>Mini-Physical:</strong> Check blood pressure, temperature, and hemoglobin levels</li>
          <li><strong>Donation:</strong> The actual blood draw takes about 10 minutes</li>
          <li><strong>Refreshments:</strong> Rest and enjoy snacks to help your body recover</li>
        </ol>

        <h3>After Donation Care</h3>
        <p>Follow these tips after donating:</p>
        <ul>
          <li>Keep the bandage on for several hours</li>
          <li>Drink extra fluids for the next 24 hours</li>
          <li>Avoid strenuous activity for the rest of the day</li>
          <li>Eat iron-rich foods to help replenish your blood</li>
        </ul>

        <h3>Common Concerns</h3>
        <p>Many first-time donors worry about pain or side effects. The needle insertion feels like a quick pinch, and most people experience no side effects. Staff are trained to help if you feel dizzy or uncomfortable.</p>
      `
    },
    {
      id: 4,
      title: "Success Stories: Lives Saved Through Donation",
      excerpt: "Inspiring stories from recipients whose lives were saved by generous blood donors in their time of need.",
      author: "David Kim",
      date: "January 3, 2026",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop",
      category: "Stories",
      readTime: "8 min read",
      content: `
        <h2>Real Stories, Real Impact</h2>
        <p>Behind every blood donation is a story of hope, survival, and gratitude. These are just a few of the countless lives touched by the generosity of blood donors.</p>

        <h3>Sarah's Story: A Mother's Second Chance</h3>
        <p>Sarah was 32 weeks pregnant when complications arose during delivery. Severe hemorrhaging put both her and her baby's lives at risk. Thanks to emergency blood transfusions from multiple donors, both Sarah and her daughter survived. Today, her daughter is a healthy 5-year-old, and Sarah has become a regular blood donor herself.</p>

        <blockquote>
          "I owe my life and my daughter's life to strangers who took the time to donate blood. Now I donate whenever I can, hoping to give another family the same gift I received." - Sarah M.
        </blockquote>

        <h3>James's Journey: Beating Leukemia</h3>
        <p>At age 12, James was diagnosed with acute lymphoblastic leukemia. His treatment required numerous blood and platelet transfusions over two years. The consistent availability of blood products was crucial to his survival during chemotherapy.</p>

        <p>James is now 18 and cancer-free. He volunteers at blood drives, sharing his story to inspire others to donate.</p>

        <h3>Maria's Miracle: Surviving a Car Accident</h3>
        <p>A devastating car accident left Maria with multiple injuries and massive blood loss. Emergency responders rushed her to the hospital where she received 15 units of blood during surgery. The readily available blood supply made the difference between life and death.</p>

        <h3>The Ripple Effect</h3>
        <p>Each of these stories represents not just one life saved, but entire families kept whole, dreams preserved, and futures made possible. Blood donors rarely meet the recipients of their donations, yet their impact resonates through generations.</p>

        <h3>Become Part of Someone's Story</h3>
        <p>Every donation has the potential to create a success story. Whether it's helping a cancer patient, an accident victim, or someone undergoing surgery, your donation matters. Schedule your donation today and become someone's hero.</p>
      `
    },
    {
      id: 5,
      title: "The Science Behind Blood Donation",
      excerpt: "Explore the fascinating science of blood donation, from collection to storage and transfusion processes.",
      author: "Dr. Sarah Johnson",
      date: "December 28, 2025",
      image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=400&fit=crop",
      category: "Science",
      readTime: "9 min read",
      content: `
        <h2>The Journey of Donated Blood</h2>
        <p>From the moment blood leaves a donor's arm to when it saves a life, it undergoes a fascinating scientific journey involving testing, processing, and careful storage.</p>

        <h3>Collection Process</h3>
        <p>Modern blood collection uses sterile, single-use equipment to ensure safety. A standard donation collects about 450-500 milliliters of whole blood, which the body naturally replaces within 24-48 hours.</p>

        <h3>Testing and Processing</h3>
        <p>After collection, blood undergoes rigorous testing:</p>
        <ul>
          <li>Blood type determination (ABO and Rh)</li>
          <li>Screening for infectious diseases (HIV, hepatitis, etc.)</li>
          <li>Antibody screening</li>
          <li>Quality control checks</li>
        </ul>

        <h3>Component Separation</h3>
        <p>Whole blood is separated into components through centrifugation:</p>
        <ul>
          <li><strong>Red Blood Cells:</strong> Used for trauma, surgery, and anemia</li>
          <li><strong>Platelets:</strong> Essential for cancer patients and clotting disorders</li>
          <li><strong>Plasma:</strong> Contains proteins for burn victims and immune disorders</li>
          <li><strong>Cryoprecipitate:</strong> Used for hemophilia and other clotting disorders</li>
        </ul>

        <h3>Storage and Shelf Life</h3>
        <p>Different components have varying storage requirements:</p>
        <ul>
          <li>Red blood cells: 42 days at 1-6°C</li>
          <li>Platelets: 5 days at 20-24°C with constant agitation</li>
          <li>Plasma: Up to one year when frozen at -18°C or colder</li>
        </ul>

        <h3>Transfusion Science</h3>
        <p>Before transfusion, compatibility testing ensures the donor blood matches the recipient. This cross-matching process prevents dangerous immune reactions and ensures patient safety.</p>

        <h3>Innovations in Blood Banking</h3>
        <p>Modern technology continues to improve blood safety and availability through pathogen reduction techniques, better storage methods, and artificial blood research.</p>
      `
    },
    {
      id: 6,
      title: "Community Impact: How Your Donation Helps",
      excerpt: "Discover the ripple effect of blood donation and how one donation can impact multiple lives in your community.",
      author: "Emily Rodriguez",
      date: "December 25, 2025",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=400&fit=crop",
      category: "Community",
      readTime: "6 min read",
      content: `
        <h2>The Community Impact of Blood Donation</h2>
        <p>Blood donation creates a ripple effect that extends far beyond the individual recipient, touching entire communities and strengthening the social fabric that binds us together.</p>

        <h3>Local Hospital Support</h3>
        <p>Community blood donations directly support local hospitals and medical facilities. When you donate locally, your blood typically stays in your community, helping neighbors, friends, and family members in their time of need.</p>

        <h3>Emergency Preparedness</h3>
        <p>Natural disasters, accidents, and emergencies can create sudden spikes in blood demand. A strong base of regular donors ensures communities can respond quickly to crises without depleting supplies.</p>

        <h3>Economic Benefits</h3>
        <p>Volunteer blood donation keeps healthcare costs lower compared to paid donation systems. This community-based approach makes blood more accessible and affordable for patients who need it.</p>

        <h3>Building Social Connections</h3>
        <p>Blood drives bring communities together, creating opportunities for social interaction and collective action toward a common good. Many donors form lasting friendships through regular participation in donation events.</p>

        <h3>Educational Opportunities</h3>
        <p>Community blood programs often include educational components, raising awareness about health, wellness, and the importance of civic participation. Schools, workplaces, and community centers become hubs for health education.</p>

        <h3>Inspiring Others</h3>
        <p>When people see their neighbors, colleagues, and friends donating blood, it inspires them to do the same. This creates a culture of giving that strengthens community bonds and promotes civic responsibility.</p>

        <h3>Supporting Vulnerable Populations</h3>
        <p>Regular community donations ensure that vulnerable populations - including cancer patients, trauma victims, and those with chronic illnesses - have access to life-saving blood products when they need them most.</p>

        <h3>Get Involved</h3>
        <p>Join your community's network of blood donors today. Whether you donate at a local blood center, participate in workplace drives, or organize donation events, your contribution makes a lasting impact on your community's health and wellbeing.</p>
      `
    }
  ];

  const post = blogPosts.find(p => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="section-container py-20 text-center">
        <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Article Not Found</h1>
        <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>The article you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/blog')} className="btn-gradient">
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="section-container">
          <div className="max-w-4xl">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90">
              <span className="flex items-center gap-2">
                <User size={18} />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={18} />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={18} />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto">
          {/* Featured Image */}
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-96 object-cover rounded-2xl mb-8 shadow-xl"
          />

          {/* Article Body */}
          <div 
            className="prose prose-lg max-w-none"
            style={{ color: 'var(--text-primary)' }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Bio */}
          <div className="mt-12 p-6 rounded-2xl border-2" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-rose-600 flex items-center justify-center text-white text-2xl font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {post.author}
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Medical professional and advocate for blood donation awareness. Passionate about educating communities on the importance of regular blood donation.
                </p>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts
                .filter(p => p.id !== post.id && p.category === post.category)
                .slice(0, 2)
                .map(relatedPost => (
                  <div 
                    key={relatedPost.id}
                    onClick={() => navigate(`/blog/${relatedPost.id}`)}
                    className="card-consistent cursor-pointer hover:shadow-xl transition-shadow"
                  >
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title}
                      className="w-full h-48 object-cover rounded-t-xl"
                    />
                    <div className="p-4">
                      <h4 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                        {relatedPost.title}
                      </h4>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {relatedPost.excerpt.substring(0, 100)}...
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Back to Blog Button */}
          <div className="mt-12 text-center">
            <button 
              onClick={() => navigate('/blog')}
              className="btn-gradient inline-flex items-center gap-2 px-8 py-3"
            >
              <ArrowLeft size={20} />
              Back to Blog
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
