import { motion } from 'framer-motion';

export const ExplanationSection = () => {
  return (
    <section className="w-full bg-[#1e1e1c] py-24 px-12 lg:px-24 border-t border-gray-800/30">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-8 gap-16">
        
        {/* Left Column - Text Content (Ratio 5) */}
        <motion.div 
          className="lg:col-span-5 text-[#FDFDD0]/80 font-light font-sans"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 text-[#FDFDD0]">
            What is Pareto Analysis in Customer Reviews?
          </h2>
          
          <div className="space-y-6 leading-relaxed text-lg">
            <p>
              Pareto Analysis is a decision-making technique based on the Pareto Principle (or the 80/20 rule). The principle states that roughly 80% of consequences come from 20% of the causes.
            </p>
            <p>
              When applied to customer reviews or complaints, it means that 80% of your negative feedback is likely caused by just 20% of the underlying issues. Instead of trying to fix every single minor complaint at once, Pareto analysis helps a business identify the "vital few" problems. By focusing resources on fixing those top issues, a company can drastically improve customer satisfaction with the least amount of effort.
            </p>

            <h3 className="text-2xl font-medium mt-12 mb-6 text-[#FDFDD0]">
              Step-by-Step: How to Perform a Pareto Analysis
            </h3>
            
            <ul className="space-y-4 list-disc pl-6 marker:text-[#D4FF14]">
              <li>
                <strong className="font-medium text-[#FDFDD0]">Collect the Data:</strong> Gather customer reviews, support tickets, or survey feedback over a specific time period.
              </li>
              <li>
                <strong className="font-medium text-[#FDFDD0]">Categorize the Issues:</strong> Group the complaints into distinct categories. For example, instead of treating "package arrived late" and "delivery took forever" as separate issues, group them both under "Shipping Delays."
              </li>
              <li>
                <strong className="font-medium text-[#FDFDD0]">Count the Frequency:</strong> Tally up how many times each category of complaint occurred.
              </li>
              <li>
                <strong className="font-medium text-[#FDFDD0]">Sort the Data:</strong> Arrange the categories in descending order, from the most frequent complaint to the least frequent.
              </li>
              <li>
                <strong className="font-medium text-[#FDFDD0]">Calculate the Cumulative Percentage:</strong>
                <ul className="list-[circle] pl-6 mt-2 space-y-2 opacity-80">
                  <li>Find the grand total of all complaints.</li>
                  <li>Calculate the percentage each category represents of the total.</li>
                  <li>Keep a running total (cumulative percentage) as you move down the sorted list. The final category will always bring the cumulative total to 100%.</li>
                </ul>
              </li>
            </ul>

            <h3 className="text-2xl font-medium mt-12 mb-6 text-[#FDFDD0]">
              How the Pareto Chart is Drawn
            </h3>

            <p>A Pareto chart is a combination of a bar graph and a line graph working together:</p>
            
            <ul className="space-y-4 list-disc pl-6 marker:text-[#D4FF14]">
              <li><strong className="font-medium text-[#FDFDD0]">The X-Axis (Bottom):</strong> Lists the complaint categories, ordered from most frequent on the left to least frequent on the right.</li>
              <li><strong className="font-medium text-[#FDFDD0]">The Left Y-Axis:</strong> Represents the raw count (frequency) of the complaints.</li>
              <li><strong className="font-medium text-[#FDFDD0]">The Bars:</strong> Drawn according to the left Y-axis. Because the data is sorted, the bars will always step down in height from left to right.</li>
              <li><strong className="font-medium text-[#FDFDD0]">The Right Y-Axis:</strong> Represents the cumulative percentage, ranging from 0% to 100%.</li>
              <li><strong className="font-medium text-[#FDFDD0]">The Line:</strong> Drawn according to the right Y-axis. It plots the cumulative percentage at each category. It usually starts at the top of the first bar and curves upward, flattening out as it approaches 100%.</li>
              <li><strong className="font-medium text-[#FDFDD0]">The 80% Cutoff:</strong> A horizontal line is often drawn at the 80% mark on the right axis. Any bars that fall under the line before it crosses the 80% threshold represent the critical issues you need to solve first.</li>
            </ul>
          </div>
        </motion.div>

        {/* Right Column - Image (Ratio 3) */}
        <motion.div 
          className="lg:col-span-3 flex items-start justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <div className="w-full border border-[#2A2A2A] rounded-2xl overflow-hidden bg-[#121212] sticky top-24">
            <img 
              src="/images/pareto-effort-results.png" 
              alt="Pareto Effort vs Results Diagram" 
              className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
