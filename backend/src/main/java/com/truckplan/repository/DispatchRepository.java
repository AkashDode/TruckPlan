
package com.truckplan.repository;

import com.truckplan.entity.Dispatch;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DispatchRepository
        extends JpaRepository<Dispatch, Long> {
}
