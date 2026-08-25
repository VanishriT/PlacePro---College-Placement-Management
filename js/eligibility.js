/**
 * PlacePro – College Placement Management System
 * Intelligent Eligibility Checker Engine
 * Evaluates candidate attributes against company criteria with itemized verdicts & scoring.
 */

class EligibilityEngine {
  /**
   * Evaluates eligibility for a student against a job's eligibility criteria
   * @param {Object} student - Full student profile (or custom simulated values)
   * @param {Object} criteria - Job eligibility criteria object
   * @returns {Object} Detailed evaluation outcome with overall score and itemized checklist
   */
  static check(student, criteria) {
    if (!student || !criteria) {
      return {
        isEligible: false,
        score: 0,
        criteriaResults: [],
        matchedSkills: [],
        missingSkills: [],
        recommendation: 'Incomplete criteria or student data.'
      };
    }

    const results = [];
    let passedCount = 0;
    const totalWeights = 100;
    let earnedScore = 0;

    // 1. CGPA Criterion (Weight: 25%)
    const cgpaRequired = criteria.min_cgpa || 0;
    const cgpaActual = parseFloat(student.cgpa) || 0;
    const cgpaPassed = cgpaActual >= cgpaRequired;
    if (cgpaPassed) {
      passedCount++;
      earnedScore += 25;
    } else if (cgpaActual >= cgpaRequired - 0.5) {
      // Partial credit for near miss in overall score
      earnedScore += 12;
    }
    results.push({
      key: 'cgpa',
      label: 'Minimum CGPA Requirement',
      required: `${cgpaRequired.toFixed(2)} CGPA`,
      actual: `${cgpaActual.toFixed(2)} CGPA`,
      passed: cgpaPassed,
      message: cgpaPassed 
        ? `CGPA requirement satisfied (${cgpaActual.toFixed(2)} >= ${cgpaRequired.toFixed(2)})`
        : `Minimum CGPA not satisfied. Required: ${cgpaRequired.toFixed(2)}, Current: ${cgpaActual.toFixed(2)}`
    });

    // 2. 10th Percentage Criterion (Weight: 15%)
    const tenthRequired = criteria.min_tenth_pct || 0;
    const tenthActual = parseFloat(student.tenth_percentage) || 0;
    const tenthPassed = tenthActual >= tenthRequired;
    if (tenthPassed) {
      passedCount++;
      earnedScore += 15;
    } else if (tenthActual >= tenthRequired - 5) {
      earnedScore += 8;
    }
    results.push({
      key: 'tenth_pct',
      label: 'Class 10th Minimum Percentage',
      required: `${tenthRequired.toFixed(1)}%`,
      actual: `${tenthActual.toFixed(1)}%`,
      passed: tenthPassed,
      message: tenthPassed 
        ? `10th Percentage requirement satisfied (${tenthActual.toFixed(1)}% >= ${tenthRequired.toFixed(1)}%)`
        : `10th Percentage requirement not satisfied (${tenthActual.toFixed(1)}% < ${tenthRequired.toFixed(1)}%)`
    });

    // 3. 12th / Diploma Percentage Criterion (Weight: 15%)
    const twelfthRequired = criteria.min_twelfth_pct || 0;
    const twelfthActual = parseFloat(student.twelfth_percentage) || 0;
    const twelfthPassed = twelfthActual >= twelfthRequired;
    if (twelfthPassed) {
      passedCount++;
      earnedScore += 15;
    } else if (twelfthActual >= twelfthRequired - 5) {
      earnedScore += 8;
    }
    results.push({
      key: 'twelfth_pct',
      label: 'Class 12th / Diploma Minimum Percentage',
      required: `${twelfthRequired.toFixed(1)}%`,
      actual: `${twelfthActual.toFixed(1)}%`,
      passed: twelfthPassed,
      message: twelfthPassed 
        ? `12th/Diploma Percentage requirement satisfied (${twelfthActual.toFixed(1)}% >= ${twelfthRequired.toFixed(1)}%)`
        : `12th/Diploma Percentage requirement not satisfied (${twelfthActual.toFixed(1)}% < ${twelfthRequired.toFixed(1)}%)`
    });

    // 4. Backlogs Criterion (Weight: 20%)
    const maxBacklogsAllowed = typeof criteria.max_backlogs === 'number' ? criteria.max_backlogs : 0;
    const backlogsActual = parseInt(student.backlogs) || 0;
    const backlogsPassed = backlogsActual <= maxBacklogsAllowed;
    if (backlogsPassed) {
      passedCount++;
      earnedScore += 20;
    }
    results.push({
      key: 'backlogs',
      label: 'Active Backlog Limit',
      required: `Max ${maxBacklogsAllowed} active backlog(s)`,
      actual: `${backlogsActual} active backlog(s)`,
      passed: backlogsPassed,
      message: backlogsPassed 
        ? `Backlog requirement satisfied (${backlogsActual} <= ${maxBacklogsAllowed})`
        : `Exceeds allowed active backlogs (${backlogsActual} > ${maxBacklogsAllowed})`
    });

    // 5. Eligible Department Criterion (Weight: 15%)
    const eligibleDepts = Array.isArray(criteria.eligible_departments) ? criteria.eligible_departments : [];
    const studentDeptCode = student.dept_code || student.department || '';
    const deptPassed = eligibleDepts.length === 0 || eligibleDepts.some(d => 
      d.toUpperCase() === studentDeptCode.toUpperCase() || 
      (student.department && student.department.toUpperCase().includes(d.toUpperCase()))
    );
    if (deptPassed) {
      passedCount++;
      earnedScore += 15;
    }
    results.push({
      key: 'department',
      label: 'Eligible Branch / Department',
      required: eligibleDepts.join(', ') || 'All Departments',
      actual: studentDeptCode || student.department || 'Not Specified',
      passed: deptPassed,
      message: deptPassed 
        ? `Department requirement satisfied (${studentDeptCode} is eligible)`
        : `Department (${studentDeptCode}) is not in the eligible list for this drive`
    });

    // 6. Required Skills Match (Weight: 10%)
    const requiredSkills = Array.isArray(criteria.required_skills) ? criteria.required_skills : [];
    const studentSkills = Array.isArray(student.skills) 
      ? student.skills.map(s => (typeof s === 'string' ? s : s.skill_name).toLowerCase())
      : [];

    const matchedSkills = [];
    const missingSkills = [];

    if (requiredSkills.length > 0) {
      requiredSkills.forEach(reqSkill => {
        const hasSkill = studentSkills.some(stSkill => 
          stSkill.includes(reqSkill.toLowerCase()) || reqSkill.toLowerCase().includes(stSkill)
        );
        if (hasSkill) {
          matchedSkills.push(reqSkill);
        } else {
          missingSkills.push(reqSkill);
        }
      });

      const skillMatchRatio = matchedSkills.length / requiredSkills.length;
      earnedScore += Math.round(skillMatchRatio * 10);
    } else {
      earnedScore += 10;
    }

    const skillsPassed = missingSkills.length === 0 || matchedSkills.length > 0;
    results.push({
      key: 'skills',
      label: 'Required Skills Match',
      required: requiredSkills.length > 0 ? requiredSkills.join(', ') : 'None specified',
      actual: `${matchedSkills.length} of ${requiredSkills.length} matched`,
      passed: skillsPassed,
      message: missingSkills.length === 0
        ? `All ${requiredSkills.length} key required skills satisfied`
        : `Matched skills: ${matchedSkills.join(', ') || 'None'}. Missing: ${missingSkills.join(', ')}`
    });

    // Overall Strict Eligibility: All mandatory hard criteria (CGPA, 10th, 12th, Backlogs, Department) must pass
    const isStrictlyEligible = cgpaPassed && tenthPassed && twelfthPassed && backlogsPassed && deptPassed;
    const finalScore = Math.min(100, Math.max(0, isStrictlyEligible ? Math.max(earnedScore, 80) : Math.min(earnedScore, 75)));

    let recommendation = '';
    if (isStrictlyEligible) {
      recommendation = `🎉 Excellent Match! You meet all mandatory eligibility criteria for this position. Your profile strength is rated at ${finalScore}%. Apply now to secure your interview slot.`;
    } else {
      const failedReasons = results.filter(r => !r.passed).map(r => r.label);
      recommendation = `⚠️ You currently do not meet the mandatory criteria for this drive due to: ${failedReasons.join('; ')}. Keep improving your portfolio for upcoming drives.`;
    }

    return {
      isEligible: isStrictlyEligible,
      score: finalScore,
      passedCount,
      totalCount: results.length,
      criteriaResults: results,
      matchedSkills,
      missingSkills,
      recommendation
    };
  }

  /**
   * Calculates student profile completion percentage (0 - 100%)
   * @param {Object} student 
   * @returns {Object} { percentage, missingFields, readyForPlacement }
   */
  static calculateProfileCompletion(student) {
    if (!student) return { percentage: 0, missingFields: ['All profile data'], readyForPlacement: false };

    let score = 0;
    const missing = [];

    // Personal details (25%)
    if (student.name && student.email && student.phone && student.dob && student.gender) {
      score += 25;
    } else {
      missing.push('Personal Details');
    }

    // Academics (30%)
    if (student.department && student.course && student.cgpa > 0 && student.tenth_percentage > 0 && student.twelfth_percentage > 0) {
      score += 30;
    } else {
      missing.push('Academic Records (CGPA/10th/12th)');
    }

    // Resume (20%)
    if (student.resume_url || student.resume_name) {
      score += 20;
    } else {
      missing.push('Resume Upload');
    }

    // Skills (15%)
    const studentSkills = window.DB ? window.DB.getAll('student_skills').filter(s => s.student_id === student.id) : (student.skills || []);
    if (studentSkills.length >= 3) {
      score += 15;
    } else if (studentSkills.length > 0) {
      score += 8;
      missing.push('Add at least 3 skills');
    } else {
      missing.push('Skills Badges');
    }

    // Projects / Certifications (10%)
    const certs = window.DB ? window.DB.getAll('certifications').filter(c => c.student_id === student.id) : (student.certifications || []);
    const projs = window.DB ? window.DB.getAll('projects').filter(p => p.student_id === student.id) : (student.projects || []);
    if (certs.length > 0 || projs.length > 0) {
      score += 10;
    } else {
      missing.push('Projects or Certifications');
    }

    return {
      percentage: Math.min(100, score),
      missingFields: missing,
      readyForPlacement: score >= 80
    };
  }
}

// Global Export
window.EligibilityEngine = EligibilityEngine;
