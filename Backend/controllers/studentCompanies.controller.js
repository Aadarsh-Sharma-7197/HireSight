import { fetchStudentCompanies, getAvailableDomains } from "../services/studentCompanies.service.js";

/**
 * Get comprehensive company recommendations for a student based on their Career DNA domain
 */
export const getStudentCompanies = async (req, res) => {
  try {
    const { domain } = req.params;

    if (!domain) {
      return res.status(400).json({
        message: "Domain parameter is required",
        availableDomains: getAvailableDomains()
      });
    }

    // Validate domain
    const availableDomains = getAvailableDomains();
    if (!availableDomains.includes(domain)) {
      return res.status(400).json({
        message: `Invalid domain: ${domain}`,
        availableDomains
      });
    }

    const result = await fetchStudentCompanies(domain);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error("[getStudentCompanies] Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch student companies",
      error: error.message
    });
  }
};

/**
 * Get available Career DNA domains for company recommendations
 */
export const getStudentCompanyDomains = async (req, res) => {
  try {
    const domains = getAvailableDomains();
    res.json({
      success: true,
      domains,
      count: domains.length
    });
  } catch (error) {
    console.error("[getStudentCompanyDomains] Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch available domains",
      error: error.message
    });
  }
};